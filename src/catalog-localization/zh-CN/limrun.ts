import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Limrun",
  description: "管理云端设备、构建沙箱、资源和密钥",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "lim_...",
      description: "在 https://console.limrun.com 的 Settings > API Keys 创建 API 密钥。",
    },
  },
};
