export function getRuntimeBasePath(): string {
  const envBase = import.meta.env?.BASE_URL || '/';
  const normalizedEnv =
    envBase === './' || envBase === '.'
      ? '/'
      : envBase.endsWith('/')
      ? envBase
      : `${envBase}/`;

  if (typeof window !== 'undefined') {
    const pathname = window.location.pathname;
    if (normalizedEnv !== '/') {
      const clean = normalizedEnv.slice(0, -1);
      if (pathname === clean || pathname.startsWith(`${clean}/`)) {
        return normalizedEnv;
      }
      return '/';
    }
    if (
      window.location.hostname.endsWith('github.io') &&
      (pathname === '/toolora' || pathname.startsWith('/toolora/'))
    ) {
      return '/toolora/';
    }
  }

  return normalizedEnv;
}

export function withBase(assetPath: string): string {
  const base = getRuntimeBasePath();
  const cleanPath = assetPath.startsWith('/') ? assetPath.slice(1) : assetPath;
  return `${base}${cleanPath}`;
}
