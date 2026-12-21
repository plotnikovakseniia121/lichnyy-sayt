import crypto from "node:crypto";
import https from "node:https";
import dns from "node:dns";
import { MetadataCredentialsProvider } from "@ydbjs/auth/metadata";
import { Driver } from "@ydbjs/core";
import { query } from "@ydbjs/query";
import { Json, Timestamp } from "@ydbjs/value/primitive";

dns.setDefaultResultOrder("ipv4first");

const ALLOWED_ORIGINS = new Set([
  "https://fdkseniia.pro",
  "https://www.fdkseniia.pro",
  "https://plotnikovakseniia121.github.io",
]);
const MAX_BODY_BYTES = 200_000;
const POLICY_VERSION = "2026-12-14";
const ALLOWED_CHANNELS = new Set(["telegram", "whatsapp"]);

let driverPromise;
let sqlClient;

function jsonResponse(statusCode, body, origin = "") {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    Vary: "Origin",
  };
  if (ALLOWED_ORIGINS.has(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Access-Control-Allow-Methods"] = "POST, OPTIONS";
    headers["Access-Control-Allow-Headers"] = "Content-Type";
    headers["Access-Control-Max-Age"] = "86400";
  }
  return {
    statusCode,
    headers,
    body: JSON.stringify(body),
    isBase64Encoded: false,
  };
}

function getHeader(event, name) {
  const headers = event?.headers || {};
  const key = Object.keys(headers).find((item) => item.toLowerCase() === name.toLowerCase());
  return key ? String(headers[key]) : "";
}

function getOrigin(event) {
  return getHeader(event, "origin").replace(/\/$/, "");
}

function getMethod(event) {
  return String(event?.httpMethod || event?.requestContext?.http?.method || "POST").toUpperCase();
}

function parseBody(event) {
  if (event?.getPayload) return event.getPayload();
  if (event?.body && typeof event.body === "object") return event.body;
  const raw = event?.isBase64Encoded
    ? Buffer.from(String(event.body || ""), "base64").toString("utf8")
    : String(event?.body || "");
  if (Buffer.byteLength(raw, "utf8") > MAX_BODY_BYTES) throw new Error("PAYLOAD_TOO_LARGE");
  return raw ? JSON.parse(raw) : {};
}

function cleanText(value, maxLength) {
  return String(value ?? "").replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function validatePayload(input) {
  const contact = input?.contact || {};
  const consent = input?.consent || {};
  const payload = {
    language: input?.language === "en" ? "en" : "ru",
    sourceUrl: cleanText(input?.sourceUrl, 500),
    contact: {
      lastName: cleanText(contact.lastName, 80),
      firstName: cleanText(contact.firstName, 80),
      middleName: cleanText(contact.middleName, 80),
      email: cleanText(contact.email, 160).toLowerCase(),
      phone: cleanText(contact.phone, 40),
      preferredChannel: cleanText(contact.preferredChannel, 20).toLowerCase(),
    },
    consent: {
      accepted: consent.accepted === true,
      purpose: cleanText(consent.purpose, 100) || "fleet-report-and-follow-up",
      policyVersion: cleanText(consent.policyVersion, 30) || POLICY_VERSION,
    },
    calculator: input?.calculator && typeof input.calculator === "object" ? input.calculator : {},
  };

  const errors = [];
  if (payload.contact.lastName.length < 2) errors.push("lastName");
  if (payload.contact.firstName.length < 2) errors.push("firstName");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.contact.email)) errors.push("email");
  if (payload.contact.phone.replace(/\D/g, "").length < 7) errors.push("phone");
  if (!ALLOWED_CHANNELS.has(payload.contact.preferredChannel)) errors.push("preferredChannel");
  if (!payload.consent.accepted) errors.push("consent");

  const calculatorJson = JSON.stringify(payload.calculator);
  if (Buffer.byteLength(calculatorJson, "utf8") > 120_000) errors.push("calculator");
  return { payload, calculatorJson, errors };
}

async function getSql() {
  if (!driverPromise) {
    driverPromise = (async () => {
      const connectionString = process.env.YDB_CONNECTION_STRING;
      if (!connectionString) throw new Error("YDB_CONNECTION_STRING is not configured");
      const driver = new Driver(connectionString, {
        credentialsProvider: new MetadataCredentialsProvider(),
      });
      await driver.ready();
      sqlClient = query(driver, { poolOptions: { maxSize: 4 } });
      return driver;
    })();
  }
  await driverPromise;
  return sqlClient;
}

async function storeLead(lead) {
  const sql = await getSql();
  const now = new Date();
  await sql`
    UPSERT INTO leads (
      id, submitted_at, language, source_url,
      last_name, first_name, middle_name, email, phone, preferred_channel,
      consent_accepted, consent_at, consent_purpose, privacy_policy_version,
      calculator_json, status
    ) VALUES (
      ${lead.id}, ${new Timestamp(now)}, ${lead.payload.language}, ${lead.payload.sourceUrl},
      ${lead.payload.contact.lastName}, ${lead.payload.contact.firstName}, ${lead.payload.contact.middleName},
      ${lead.payload.contact.email}, ${lead.payload.contact.phone}, ${lead.payload.contact.preferredChannel},
      ${true}, ${new Timestamp(now)}, ${lead.payload.consent.purpose}, ${lead.payload.consent.policyVersion},
      ${new Json(lead.calculatorJson)}, ${"new"}
    );
  `;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[character]));
}

function formatNumber(value, currency = "RUB") {
  const number = Number(value);
  if (!Number.isFinite(number)) return "не указано";
  try {
    return new Intl.NumberFormat("ru-RU", { style: "currency", currency, maximumFractionDigits: 0 }).format(number);
  } catch {
    return new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 }).format(number);
  }
}

function buildTelegramMessage(lead) {
  const { contact } = lead.payload;
  const calculator = lead.payload.calculator || {};
  const currency = cleanText(calculator.currency, 6) || "RUB";
  const result = calculator.result ?? calculator.fleetResult ?? calculator.netResult;
  return [
    "<b>Новая заявка с fdkseniia.pro</b>",
    "",
    `<b>Контакт:</b> ${escapeHtml([contact.lastName, contact.firstName, contact.middleName].filter(Boolean).join(" "))}`,
    `<b>Email:</b> ${escapeHtml(contact.email)}`,
    `<b>Телефон:</b> ${escapeHtml(contact.phone)}`,
    `<b>Предпочтительный канал:</b> ${escapeHtml(contact.preferredChannel === "telegram" ? "Telegram" : "WhatsApp")}`,
    "",
    `<b>Период:</b> ${escapeHtml(calculator.month || "не указан")}`,
    `<b>Машин:</b> ${escapeHtml(calculator.totalFleet ?? "не указано")}`,
    `<b>Выручка:</b> ${escapeHtml(formatNumber(calculator.revenue, currency))}`,
    `<b>Результат после прямых расходов:</b> ${escapeHtml(formatNumber(result, currency))}`,
    "",
    `<b>ID заявки:</b> <code>${escapeHtml(lead.id)}</code>`,
  ].join("\n");
}

function postTelegramRelay(url, token, text, address) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({ text });
    const request = https.request(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(body),
        "Authorization": `Bearer ${token}`,
      },
      lookup: (_hostname, options, callback) => {
        if (options?.all) callback(null, [{ address, family: 4 }]);
        else callback(null, address, 4);
      },
    }, (response) => {
      response.resume();
      response.on("end", () => {
        if (response.statusCode >= 200 && response.statusCode < 300) resolve();
        else reject(new Error(`Telegram relay returned ${response.statusCode}`));
      });
    });

    request.setTimeout(8_000, () => request.destroy(new Error(`Telegram relay timeout via ${address}`)));
    request.on("error", reject);
    request.end(body);
  });
}

async function notifyTelegram(lead) {
  const relaySecret = process.env.TELEGRAM_RELAY_SECRET;
  if (!relaySecret) throw new Error("Telegram relay secret is not configured");

  const relayUrl = "https://fdkseniia-leads.plotnikovakseniia121.workers.dev";
  const addresses = await dns.promises.resolve4(new URL(relayUrl).hostname);
  let lastError;
  for (const address of addresses) {
    try {
      await postTelegramRelay(relayUrl, relaySecret, buildTelegramMessage(lead), address);
      return;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error("Telegram relay has no IPv4 addresses");
}

async function notifyGoogleSheet(lead) {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  const secret = process.env.GOOGLE_SHEETS_WEBHOOK_SECRET;
  if (!url || !secret) throw new Error("Google Sheets webhook is not configured");

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret, lead }),
    redirect: "follow",
    signal: AbortSignal.timeout(12_000),
  });

  if (!response.ok) throw new Error(`Google Sheets webhook returned ${response.status}`);
  const result = await response.json().catch(() => null);
  if (!result?.ok) {
    throw new Error(`Google Sheets webhook rejected request: ${result?.error || "unknown"}`);
  }
}

export async function handler(event) {
  const origin = getOrigin(event);
  const method = getMethod(event);

  if (origin && !ALLOWED_ORIGINS.has(origin)) return jsonResponse(403, { ok: false, error: "origin_not_allowed" });
  if (method === "OPTIONS") return jsonResponse(204, {}, origin);
  if (method !== "POST") return jsonResponse(405, { ok: false, error: "method_not_allowed" }, origin);
  if (!getHeader(event, "content-type").toLowerCase().includes("application/json")) {
    return jsonResponse(415, { ok: false, error: "content_type_required" }, origin);
  }

  try {
    const input = parseBody(event);
    const { payload, calculatorJson, errors } = validatePayload(input);
    if (errors.length) return jsonResponse(400, { ok: false, error: "validation_failed", fields: errors }, origin);

    const lead = {
      id: crypto.randomUUID(),
      submittedAt: new Date().toISOString(),
      payload,
      calculatorJson,
    };
    await storeLead(lead);
    try {
      await notifyGoogleSheet(lead);
    } catch (sheetError) {
      console.error("Google Sheets notification failed", sheetError);
    }
    try {
      await notifyTelegram(lead);
    } catch (notificationError) {
      console.error("Telegram notification failed", notificationError);
    }

    return jsonResponse(201, { ok: true, id: lead.id }, origin);
  } catch (error) {
    console.error("Lead handler failed", error);
    const status = error?.message === "PAYLOAD_TOO_LARGE" ? 413 : 500;
    return jsonResponse(status, { ok: false, error: status === 413 ? "payload_too_large" : "internal_error" }, origin);
  }
}

export const __test = { validatePayload, buildTelegramMessage, jsonResponse };
