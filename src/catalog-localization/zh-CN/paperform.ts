import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Paperform",
  description: "在线表单、提交记录与表单交易",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PAPERFORM_API_KEY",
      description:
        "Paperform API 密钥，与 Authorization: Bearer <api_key> 请求头一起使用。从 Paperform 开发者账户页面生成或复制：https://paperform.co/account/developer。",
    },
  },
};
