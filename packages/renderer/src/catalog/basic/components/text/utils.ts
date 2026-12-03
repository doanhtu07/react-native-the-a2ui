import type { TextVariant } from './types'

const MARKDOWN_HEADING = /^(#{1,5})[ \t]+([\s\S]*)$/

/**
 * v1.0 moved headings from `Text.variant` into Markdown, so the leading
 * `#`–`#####` marker picks the heading style and is removed from the text.
 * The rest of the string stays verbatim: the renderer has no Markdown
 * renderer, and hosts that want one replace Text through the catalog.
 *
 * v0.9 vs v1.0:
 *
 * | Protocol | Message                                | Result                          | Rendered        |
 * | -------- | -------------------------------------- | ------------------------------- | --------------- |
 * | v0.9     | `{ variant: "h1", text: "# heading" }` | `text: "# heading"`, `h1`       | `# heading`, h1 |
 * | v0.9     | `{ variant: "h1", text: "heading" }`   | `text: "heading"`, `h1`         | `heading`, h1   |
 * | v0.9     | `{ text: "# heading" }`                | `text: "# heading"`, `body`     | `# heading`     |
 * | v1.0     | `{ text: "# heading" }`                | `text: "heading"`, `h1`         | `heading`, h1   |
 * | v1.0     | `{ text: "## heading" }`               | `text: "heading"`, `h2`         | `heading`, h2   |
 *
 * v0.9 never calls this: it takes the heading from its explicit `variant` and
 * keeps any `#` in the text verbatim. v1.0 has no heading variant, so the
 * leading marker is the heading signal.
 */
export function parseMarkdownHeading(text: string, variant: TextVariant) {
  const match = MARKDOWN_HEADING.exec(text)

  if (!match) {
    return { text, variant }
  }

  return {
    text: match[2] ?? '',
    variant: `h${match[1]!.length}` as TextVariant,
  }
}
