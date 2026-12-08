import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "DocRaptor",
  description: "将 HTML 与 XML 转换为 PDF 和表格文档",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DOCRAPTOR_API_KEY",
      description:
        "DocRaptor API 密钥，用作 Basic 认证用户名。从 DocRaptor 控制台的“账户 > API 凭据”中复制：https://docraptor.com/login",
    },
  },
};
