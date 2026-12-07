type ClassValue = string | false | null | undefined;

/** Tiny className joiner so we don't need an extra dependency. */
export const cn = (...values: ClassValue[]): string =>
  values.filter(Boolean).join(" ");
