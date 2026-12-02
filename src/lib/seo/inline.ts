/**
 * Inline text with two kinds of square-bracket token, parsed without regular
 * expressions so the rules are easy to read and to test.
 *
 *   [label](/path)   a link
 *   [anything else]  a placeholder the owner has not filled in yet
 *
 * Placeholders are never removed or reworded by the code. They are drawn
 * visibly (see `Inline`) and counted here, so a page that still has one can be
 * recognised and kept off the sitemap and out of structured data.
 */
export type InlineToken =
  | { kind: "text"; text: string }
  | { kind: "link"; label: string; href: string }
  | { kind: "placeholder"; text: string };

export function parseInline(input: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  let text = "";
  let index = 0;

  const flush = () => {
    if (text) tokens.push({ kind: "text", text });
    text = "";
  };

  while (index < input.length) {
    const open = input.indexOf("[", index);
    if (open === -1) {
      text += input.slice(index);
      break;
    }
    const close = input.indexOf("]", open + 1);
    if (close === -1) {
      text += input.slice(index);
      break;
    }

    text += input.slice(index, open);
    const label = input.slice(open + 1, close);

    if (input[close + 1] === "(") {
      const end = input.indexOf(")", close + 2);
      if (end !== -1) {
        flush();
        tokens.push({ kind: "link", label, href: input.slice(close + 2, end) });
        index = end + 1;
        continue;
      }
    }

    flush();
    tokens.push({ kind: "placeholder", text: input.slice(open, close + 1) });
    index = close + 1;
  }

  flush();
  return tokens;
}

/** The placeholders in a string, as written, including their brackets. */
export function placeholdersIn(input: string): string[] {
  return parseInline(input).flatMap((token) => (token.kind === "placeholder" ? [token.text] : []));
}

export const hasPlaceholder = (input: string) => placeholdersIn(input).length > 0;

/** The visible words of a string: links keep their label, placeholders stay. */
export function plainInline(input: string): string {
  return parseInline(input)
    .map((token) => {
      if (token.kind === "text") return token.text;
      if (token.kind === "link") return token.label;
      return token.text;
    })
    .join("");
}
