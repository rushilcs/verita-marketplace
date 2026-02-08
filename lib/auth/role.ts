export function isOpsEmail(email?: string | null) {
  if (!email) return false;
  const allowlistRaw = process.env.OPS_ALLOWLIST_EMAILS ?? "";
  const domainsRaw = process.env.OPS_ALLOWED_DOMAINS ?? "verita.ai";

  const allowlist = allowlistRaw
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);

  const domains = domainsRaw
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);

  const emailLower = email.toLowerCase();
  const domain = emailLower.split("@")[1] ?? "";

  if (allowlist.includes(emailLower)) return true;
  if (domain && domains.includes(domain)) return true;
  return false;
}
