import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Intuiface",
  description: "交互式数字体验与远程事件触发",
  auth: {
    api_key: {
      label: "凭据密钥",
      placeholder: "INTUIFACE_CREDENTIAL_KEY",
      description:
        "具有 Web Triggers 范围的 Intuiface 凭据密钥，随 x-api-key 请求头发送。可在官方凭据密钥页面创建或管理密钥：https://my.intuiface.com/credentialkeys?scope=API_WebTriggers。",
    },
  },
};
