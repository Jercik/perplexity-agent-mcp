export function stripThinkContent(input: string, finishReason?: string | null): string {
  const content = input.trimStart();
  if (!content.startsWith("<think>")) {
    return input;
  }

  const closingTag = "</think>";
  const closingIndex = content.indexOf(closingTag);
  if (closingIndex !== -1) {
    return content.slice(closingIndex + closingTag.length);
  }
  if (finishReason === "length") {
    throw new Error("Perplexity API reached its output limit before returning an answer");
  }
  return input;
}
