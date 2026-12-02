// Deterministic class-name joiner for stateless UI components.
// Avoids extra runtime dependencies while filtering empty values cleanly.

export function cn(
  ...inputs: ReadonlyArray<string | false | null | undefined>
): string {
  const tokens: string[] = [];
  for (const input of inputs) {
    if (typeof input === "string" && input.length > 0) {
      tokens.push(input);
    }
  }

  return tokens.join(" ");
}
