export function stripThinkContent(input: string): string | undefined {
  const content = input.trimStart();
  if (!content.startsWith("<think>")) {
    return input;
  }

  const closingTag = "</think>";
  const closingIndex = content.indexOf(closingTag);
  if (closingIndex === -1) {
    return undefined;
  }
  return content.slice(closingIndex + closingTag.length);
}
