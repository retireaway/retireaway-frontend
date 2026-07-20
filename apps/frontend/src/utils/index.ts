export function isValidEmail(email: unknown): email is string {
  if (typeof email !== "string") return false;

  const regex =
    // eslint-disable-next-line require-unicode-regexp
    /^[\w!#$%&'*+\-./=?^`{|}~]+@[0-9a-z](?:[-0-9a-z]{0,61}[0-9a-z])?(?:\.[0-9a-z](?:[-0-9a-z]{0,61}[0-9a-z])?)*$/i;

  return regex.test(email);
}
