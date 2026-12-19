# fdkseniia-leads-api

Yandex Cloud Function for the lead form on `fdkseniia.pro`.

Runtime: Node.js 22. Entrypoint: `index.handler`.

Required configuration:

- service account `fdkseniia-leads-api` attached to the function version;
- role `ydb.editor` on the YDB database `fdkseniia-leads`;
- `YDB_CONNECTION_STRING` set to the full YDB endpoint;
- secrets `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` supplied through Yandex Lockbox or protected environment settings.

The function validates the request, writes the lead to the `leads` table, then sends a short Telegram notification through the protected Cloudflare Worker relay. A notification failure does not discard a lead already saved in YDB.
