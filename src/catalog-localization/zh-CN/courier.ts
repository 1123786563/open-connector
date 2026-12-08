import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Courier",
  description: "多渠道通知、用户资料与订阅名单管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "COURIER_API_KEY",
      description:
        "Courier API 密钥，用于 Authorization Bearer 请求头。在 Courier 仪表板的 API 密钥页面创建或管理密钥：https://app.courier.com/settings/api-keys",
    },
  },
};
