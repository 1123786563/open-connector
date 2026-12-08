import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Contentstack Content Management",
  description: "跨分支、模型与语言的结构化内容编辑",
  auth: {
    api_key: {
      label: "管理令牌",
      placeholder: "CONTENTSTACK_MANAGEMENT_TOKEN",
      description:
        "Contentstack 管理令牌，通过 authorization 请求头发送。可在“设置 > 令牌 > 管理令牌”下创建或查看：https://www.contentstack.com/docs/developers/create-tokens/create-a-management-token",
    },
  },
};
