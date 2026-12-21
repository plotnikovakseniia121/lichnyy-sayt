# fdkseniia-leads-api

Yandex Cloud Function for the lead form on `fdkseniia.pro`.

Runtime: Node.js 22. Entrypoint: `index.handler`.

Required configuration:

- service account `fdkseniia-leads-api` attached to the function version;
- role `ydb.editor` on the YDB database `fdkseniia-leads`;
- `YDB_CONNECTION_STRING` set to the full YDB endpoint;
- secret `TELEGRAM_RELAY_SECRET` supplied through Yandex Lockbox or protected environment settings;
- `GOOGLE_SHEETS_WEBHOOK_URL` and `GOOGLE_SHEETS_WEBHOOK_SECRET` supplied through protected environment settings.

The function validates the request, writes the lead to the `leads` table, copies it to the protected Google Sheets webhook, then sends a short Telegram notification through the protected Cloudflare Worker relay. The bot token and chat ID remain only in Cloudflare. A secondary integration failure does not discard a lead already saved in YDB.
