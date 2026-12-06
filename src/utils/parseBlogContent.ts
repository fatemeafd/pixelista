type BlogContentBlock = {
  type: "heading" | "paragraph" | "code";
  content: string;
};

export function parseBlogContent(content: string): BlogContentBlock[] {
  const blocks: BlogContentBlock[] = [];

  const parts = content
    .replace(/\r\n/g, "\n")
    .trim()
    .split(/^```[\w+-]*[ \t]*\n([\s\S]*?)^```[ \t]*$/m);

  parts.forEach((part, index) => {
    if (index % 2 === 1) {
      blocks.push({
        type: "code",
        content: part.replace(/\n$/, ""),
      });
      return;
    }

    part
      .split(/\n\s*\n/)
      .map((block) => block.trim())
      .filter(Boolean)
      .forEach((text) => {
        if (text.startsWith("## ")) {
          blocks.push({
            type: "heading",
            content: text.slice(3),
          });
        } else {
          blocks.push({
            type: "paragraph",
            content: text,
          });
        }
      });
  });

  return blocks;
}