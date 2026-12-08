import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Rebrandly",
  description: "品牌短链接与目标网址管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "REBRANDLY_API_KEY",
      description:
        "Rebrandly API 密钥，随 apikey 请求头发送。在 Rebrandly 仪表板中创建或查看 API 密钥：https://app.rebrandly.com/settings/api-keys。",
    },
  },
};
