import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "httpSMS",
  description: "通过已连接手机收发短信与彩信",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "HTTPSMS_API_KEY",
      description:
        "随 x-api-key 请求头发送的 httpSMS API 密钥。可在 httpSMS 设置页面创建或复制 API 密钥：https://httpsms.com/settings。",
    },
  },
};
