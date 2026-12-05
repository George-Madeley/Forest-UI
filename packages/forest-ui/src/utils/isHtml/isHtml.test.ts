import { describe, expect, it } from "vitest";

import isHtml from "./isHtml";

describe("isHtml", () => {
  it.each(["", "   ", "plain text", "a < b and c > d"])(
    "returns false for %j",
    (input) => expect(isHtml(input)).toBe(false)
  );

  it.each([
    "<div>hi</div>",
    "  <p>padded</p>  ",
    "<!doctype html><html><body><div>x</div></body></html>",
    "text with a <br> break",
  ])("returns true for %j", (input) => expect(isHtml(input)).toBe(true));

  it.each([
    "<!doctype html><html><body><main>x</main></body></html>",
    "<html><body>text only</body></html>",
    "<head><title>t</title></head>",
  ])("returns true for a document structure in %j", (input) =>
    expect(isHtml(input)).toBe(true)
  );

  it("accepts uncommon tags when there are at least three elements", () => {
    expect(isHtml("<x-a></x-a><x-b></x-b><x-c></x-c>")).toBe(true);
    expect(isHtml("<x-a></x-a><x-b></x-b>")).toBe(false);
  });
});
