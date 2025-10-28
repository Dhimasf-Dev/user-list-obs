/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_AVATAR_BASE_URL: string
  readonly VITE_AVATAR_SIZE: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
