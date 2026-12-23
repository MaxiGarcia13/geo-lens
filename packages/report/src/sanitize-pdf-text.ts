const WIN_ANSI_REPLACEMENTS: Record<string, string> = {
  '\u2013': '-',
  '\u2014': '-',
  '\u2018': '\'',
  '\u2019': '\'',
  '\u201C': '"',
  '\u201D': '"',
  '\u2022': '-',
  '\u2026': '...',
  '\u00A0': ' ',
  '\u2192': '->',
  '\u2713': '',
  '\u2714': '',
};

export function sanitizePdfText(value: string): string {
  let out = '';
  for (const char of value) {
    const replacement = WIN_ANSI_REPLACEMENTS[char];
    if (replacement != null) {
      out += replacement;
      continue;
    }
    const code = char.codePointAt(0) ?? 0;
    if (code === 0x09 || code === 0x0A || code === 0x0D) {
      out += ' ';
      continue;
    }
    if (code < 0x20 || code === 0x7F) {
      continue;
    }
    if (code > 0xFF) {
      out += '?';
      continue;
    }
    out += char;
  }
  return out;
}
