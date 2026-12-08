import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Help Scout Docs",
  description: "客户自助知识库与帮助文章管理",
  auth: {
    api_key: {
      label: "Docs API 密钥",
      placeholder: "HELPSCOUT_DOCS_API_KEY",
      description:
        "Help Scout Docs API 密钥，用于 HTTP Basic Authentication。在 Help Scout Docs 中，打开 Authentication，然后选择 API Keys 标签：https://developer.helpscout.com/docs-api/。",
    },
  },
};
