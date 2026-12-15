export function brandFromUrl(url: string): string {
  const host = hostnameFromUrl(url);
  if (host.length === 0) {
    return 'Site';
  }

  const bare = host.replace(/^www\./i, '');
  const [label = ''] = bare.split('.');
  const trimmed = label.trim();
  if (trimmed.length === 0) {
    return bare;
  }

  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function hostnameFromUrl(url: string): string {
  const trimmed = url.trim();
  if (trimmed.length === 0) {
    return '';
  }

  const withScheme = trimmed.includes('://')
    ? trimmed
    : `https://${trimmed}`;
  const withoutScheme = withScheme.replace(/^[a-z][a-z0-9+.-]*:\/\//i, '');
  const host = withoutScheme.split('/')[0]?.split('?')[0]?.split('#')[0] ?? '';
  if (host.length === 0 || host.includes(' ')) {
    return '';
  }

  return host.toLowerCase();
}
