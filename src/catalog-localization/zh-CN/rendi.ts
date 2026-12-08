import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Rendi",
  description: "在云端运行 FFmpeg，管理媒体文件和元数据",
  auth: {
    api_key: {
      label: "API Key",
      placeholder: "YOUR_RENDI_API_KEY",
      description: "在 https://app.rendi.dev/sign-up 创建并激活账户，然后复制 Rendi API key 并粘贴到此处。",
    },
  },
};
