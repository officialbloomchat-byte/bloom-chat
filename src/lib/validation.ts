const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: unknown): email is string {
  return (
    typeof email === "string" &&
    email.trim().length <= 160 &&
    EMAIL_REGEX.test(email.trim())
  );
}

export function isNonEmptyString(
  value: unknown,
  minLength = 1,
  maxLength = 500
): value is string {
  if (typeof value !== "string") return false;
  const trimmed = value.trim();
  return trimmed.length >= minLength && trimmed.length <= maxLength;
}
