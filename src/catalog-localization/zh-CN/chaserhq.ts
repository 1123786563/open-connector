import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ChaserHQ",
  description: "应收账款跟踪与客户发票记录管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CHASER_API_KEY",
      description:
        "Chaser API 密钥，与 API Secret 一起用于 HTTP Basic 认证。在 Chaser 的“组织设置 > 集成 > 获取 API 密钥”下找到这两个值：https://my.chaserhq.com/settings/integrations",
    },
  },
};
