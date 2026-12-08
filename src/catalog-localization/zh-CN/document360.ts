import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Document360",
  description: "知识库文章、分类与多语言文档",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "DOCUMENT360_API_TOKEN",
      description:
        "Document360 API 令牌，在 api_token 头中传递。在 Document360 知识库门户的 Settings > Knowledge base portal > API tokens 中创建：https://apidocs.document360.com/apidocs/api-token",
    },
  },
};
