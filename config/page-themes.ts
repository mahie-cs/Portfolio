/**
 * Every page gets its own colour. The actual colours live in app/globals.css
 * under `[data-page="..."]`. The key is the first URL segment ("home" for "/").
 */
export const pageKey = (pathname: string) => pathname.split('/')[1] || 'home';
