export function isValidEmail(email: unknown): email is string {
  if (typeof email !== "string") return false;

  const regex =
    // eslint-disable-next-line require-unicode-regexp
    /^[\w!#$%&'*+\-./=?^`{|}~]+@[0-9a-z](?:[-0-9a-z]{0,61}[0-9a-z])?(?:\.[0-9a-z](?:[-0-9a-z]{0,61}[0-9a-z])?)*$/i;

  return regex.test(email);
}

export function preferentialSort<T, U>(
  xs: readonly T[],
  ordering: readonly U[],
  isEq: (item: T, orderingItem: U) => boolean,
) {
  return [...xs].toSorted((a, b) => {
    const idxA = ordering.findIndex((o) => isEq(a, o));

    const idxB = ordering.findIndex((o) => isEq(b, o));

    const areBothAbsent = Math.max(idxA, idxB) < 0;
    const areBothPresent = Math.min(idxA, idxB) > -1;

    return areBothPresent || areBothAbsent ? idxA - idxB : idxB - idxA;
  });
}
