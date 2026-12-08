import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Limrun MCP",
  description: "通过截图和界面操作控制云端设备",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "lim_...",
      description: "授权 OOMOL 管理的 Limrun OAuth 客户端，或在 https://console.limrun.com 创建 API 密钥。",
    },
  },
};
