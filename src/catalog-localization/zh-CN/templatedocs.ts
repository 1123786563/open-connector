import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TemplateDocs",
  description: "文档模板填充与 DOCX 或 PDF 生成",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TEMPLATEDOCS_API_KEY",
      description:
        "TemplateDocs 组织 API 密钥，以 Bearer token 发送。可在 https://templatedocs.io/settings/api-keys 创建或管理密钥，配置说明见 https://templatedocs.io/docs/api/auth。",
    },
  },
};
