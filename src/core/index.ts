// Công nghệ lõi không ai ngờ được :)))
export function formatText(input: string) {
  const space = String.fromCodePoint(0x2009);
  return input.replace(/\n\n/g, `${space}$\\\\$`);
}
