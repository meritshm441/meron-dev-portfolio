/** Splits text so hyphenated compounds ("full-stack", "data-heavy") can be
    rendered as nowrap spans: display-size headings must not break at the
    hyphen. */
export function keepCompounds(text: string): { text: string; keep: boolean }[] {
  return text
    .split(/(\S+-\S+)/)
    .filter(Boolean)
    .map((part) => ({ text: part, keep: /\S-\S/.test(part) }))
}
