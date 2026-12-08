import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Storyblok",
  description: "无头内容管理与多语言内容分发",
  auth: {
    api_key: {
      label: "内容交付 API 访问令牌",
      placeholder: "STORYBLOK_ACCESS_TOKEN",
      description:
        "Storyblok Content Delivery API 公共或预览令牌作为 token 查询参数发送。从 Storyblok 空间的设置 > 访问令牌下创建或管理每个空间的令牌：https://www.storyblok.com/docs/concepts/access-tokens。",
    },
  },
};
