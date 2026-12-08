import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Crossref",
  description: "学术元数据、DOI 查询与参考文献匹配",
  auth: {
    api_key: {
      label: "Metadata Plus API 密钥",
      placeholder: "CROSSREF_PLUS_API_KEY",
      description:
        "可选的 Crossref Metadata Plus API 密钥，用于 Plus 请求池。您可以在官方 Crossref 密钥管理器中创建或查看密钥：https://manage.crossref.org/keys",
    },
  },
};
