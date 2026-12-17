/**
 * Make custom webhook that writes every enquiry into one Google Sheet.
 * Set PUBLIC_MAKE_WEBHOOK_URL in the environment (Vercel and local .env).
 * Until it is set, forms keep going to Web3Forms so a lead is not dropped.
 *
 * Sheet columns, in order:
 * submitted_at, form_type, subject, source_page, name, email, phone,
 * motel_name, website, message, motel_connect, details
 */
const env = import.meta.env as { PUBLIC_MAKE_WEBHOOK_URL?: string };

export const MAKE_WEBHOOK_URL = (env.PUBLIC_MAKE_WEBHOOK_URL || '').trim();
