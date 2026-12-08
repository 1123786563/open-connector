import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Contentful GraphQL",
  description: "通过 GraphQL 获取已发布与预览内容",
  auth: {
    api_key: {
      label: "内容 API 令牌",
      placeholder: "CONTENTFUL_DELIVERY_OR_PREVIEW_TOKEN",
      description:
        "Contentful GraphQL 内容 API 访问令牌，用于 Authorization Bearer 请求头。可在 Contentful Web 应用的“空间设置 > API 密钥”中创建或复制交付和预览令牌：https://app.contentful.com/spaces",
    },
  },
};
