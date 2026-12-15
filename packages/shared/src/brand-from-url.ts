export function brandFromUrl(url: string): string {
  try {
    const host = new URL(url.includes('://')
      ? url
      : `https://${url}`).hostname.replace(/^www\./i, '');
    const [label = ''] = host.split('.');
    const trimmed = label.trim();
    if (trimmed.length === 0) {
      return host.length > 0
        ? host
        : 'Site';
    }

    return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
  } catch {
    return 'Site';
  }
}
