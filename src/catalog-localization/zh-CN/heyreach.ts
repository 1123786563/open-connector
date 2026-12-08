import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "HeyReach",
  description: "LinkedIn 外联活动与销售线索管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "HEYREACH_API_KEY",
      description:
        "HeyReach API 密钥，随 X-API-KEY 请求头发送。可在 HeyReach 账户的 设置 > API 中创建或复制：https://app.heyreach.io/account/login。",
    },
  },
};
