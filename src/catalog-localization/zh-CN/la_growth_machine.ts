import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "La Growth Machine",
  description: "销售拓客、受众列表与外联自动化",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "LGM_API_KEY",
      description:
        "La Growth Machine API 密钥，随 Authorization: Bearer 请求头发送。在 La Growth Machine API 设置中创建或查看：https://app.lagrowthmachine.com/settings/api。",
    },
  },
};
