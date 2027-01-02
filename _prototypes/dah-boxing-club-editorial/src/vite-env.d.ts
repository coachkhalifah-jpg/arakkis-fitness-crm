/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ARAKKIS_ORIGIN?: string;
  readonly VITE_DAH_REGISTER_SLUG?: string;
  readonly VITE_CENTER_DC_REGISTER_SLUG?: string;
  readonly VITE_PUBLIC_REGISTRATION_ENABLED?: string;
  readonly VITE_CONTACT_HREF?: string;
  readonly VITE_PROTOTYPE_CHROME?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
