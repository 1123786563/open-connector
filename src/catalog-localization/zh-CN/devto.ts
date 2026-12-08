import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Dev.to",
  description: "开发者文章、技术讨论与社区内容发布",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "devto_api_key",
      description:
        "DEV API 密钥，通过 api-key 请求头发送。Forem 文档说明该密钥从你的 DEV 设置页面生成：https://developers.forem.com/api。",
    },
  },
};
