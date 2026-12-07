import { describe, expect, it } from "vitest";
import { parseBlogContent } from "./parseBlogContent";

describe("parseBlogContent", () => {
  it("parses ordinary paragraphs", () => {
    expect(parseBlogContent("First\n\nSecond")).toEqual([
      { type: "paragraph", content: "First" },
      { type: "paragraph", content: "Second" },
    ]);
  });

  it("parses section headings", () => {
    expect(parseBlogContent("## Heading")).toEqual([
      { type: "heading", content: "Heading" },
    ]);
  });

  it("parses fenced CSS code blocks", () => {
    expect(
      parseBlogContent("```css\nbody {\n  color: black;\n}\n```"),
    ).toEqual([
      {
        type: "code",
        content: "body {\n  color: black;\n}",
      },
    ]);
  });

  it("preserves blank lines inside code blocks", () => {
    expect(
      parseBlogContent("```js\nconst a = 1;\n\nconst b = 2;\n```"),
    ).toEqual([
      {
        type: "code",
        content: "const a = 1;\n\nconst b = 2;",
      },
    ]);
  });

  it("parses mixed Persian text and code", () => {
    expect(
      parseBlogContent("## عنوان\n\nمتن\n\n```\nwindow.print()\n```"),
    ).toEqual([
      { type: "heading", content: "عنوان" },
      { type: "paragraph", content: "متن" },
      { type: "code", content: "window.print()" },
    ]);
  });

  it("handles multiple fenced code blocks", () => {
    expect(
      parseBlogContent("```css\na {}\n```\n\nText\n\n```tsx\n<button />\n```"),
    ).toEqual([
      { type: "code", content: "a {}" },
      { type: "paragraph", content: "Text" },
      { type: "code", content: "<button />" },
    ]);
  });

  it("handles Windows line endings", () => {
    expect(
      parseBlogContent("```css\r\na {}\r\n```"),
    ).toEqual([
      { type: "code", content: "a {}" },
    ]);
  });

  it("handles empty content", () => {
    expect(parseBlogContent("")).toEqual([]);
  });
});