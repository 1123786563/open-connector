import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Breeze",
  description: "教会人员档案、分组与行政记录管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "breeze_api_key",
      description:
        "Breeze API 密钥，通过 Api-key 请求头发送。从你的 Breeze 账户的 API 页面生成或复制：https://app.breezechms.com/api。",
    },
  },
};
