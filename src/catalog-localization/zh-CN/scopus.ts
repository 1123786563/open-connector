import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Scopus",
  description: "学术文献检索与作者及机构资料查询",
  auth: {
    api_key: {
      label: "Elsevier API 密钥",
      placeholder: "ELSEVIER_API_KEY",
      description:
        "在 X-ELS-APIKey 请求头中发送的 Elsevier API 密钥。在 https://dev.elsevier.com/apikey/manage 创建或管理密钥，并在 https://dev.elsevier.com/policy.html 查看官方 API 政策",
    },
  },
};
