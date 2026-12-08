import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Evervault",
  description: "应用数据加密、解密与安全值处理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "api_key_...",
      description:
        "Evervault API 密钥，用作 HTTP Basic 密码。在 Evervault 仪表板的 App Settings -> API Keys 中创建并复制：https://app.evervault.com",
    },
  },
};
