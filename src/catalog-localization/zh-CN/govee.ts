import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Govee",
  description: "智能设备控制、状态监测与灯光场景",
  auth: {
    api_key: {
      label: "Govee API 密钥",
      placeholder: "GOVEE_API_KEY",
      description:
        "Govee API 密钥，通过 Govee-API-Key 请求头发送。请在 Govee Home 应用中通过设置 > 申请 API 密钥进行申请：https://developer.govee.com/reference/apply-you-govee-api-key。",
    },
  },
};
