interface ImportMetaEnv {
  readonly PUBLIC_SITE_URL?: string;
  readonly PUBLIC_GTM_ID?: string;
  readonly PUBLIC_GA_ID?: string;
}
interface Window {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
}
