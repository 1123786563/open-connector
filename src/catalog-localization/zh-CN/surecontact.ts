import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SureContact",
  description: "联系人资料、标签与邮件列表管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SURECONTACT_API_KEY",
      description:
        "SureContact API 密钥随 X-API-Key 标头发送。从 https://api.surecontact.com/docs 文档所述的 SureContact API 设置区域创建或查看。",
    },
  },
};
