import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Roam HQ",
  description: "虚拟办公空间消息与会议录制管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ROAM_API_KEY",
      description: "Roam HQ API 密钥，作为 Bearer 令牌发送。在 Roam 管理 > 开发者中创建 API 密钥：https://ro.am/s/。",
    },
  },
};
