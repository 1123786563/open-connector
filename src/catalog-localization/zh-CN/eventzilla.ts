import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Eventzilla",
  description: "活动票务、参会报名与交易管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "eventzilla_api_key",
      description:
        "Eventzilla API 密钥，随 x-api-key 请求头发送。在 Eventzilla 的“设置 > 应用管理”中创建：https://www.eventzilla.net/admin/ManageSettings?mode=appmanagement",
    },
  },
};
