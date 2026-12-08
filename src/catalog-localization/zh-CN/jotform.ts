import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Jotform",
  description: "在线表单与结构化提交收集",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "JOTFORM_API_KEY",
      description:
        "随 APIKEY 请求头发送的 Jotform API 密钥。可从“账户 API > 创建新密钥”创建：https://www.jotform.com/help/253-how-to-create-jotform-api-key/。",
    },
  },
};
