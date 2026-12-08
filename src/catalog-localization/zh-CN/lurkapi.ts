import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "LurkAPI",
  description: "公开社交资料、帖子、评论与转录",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "lk_live_...",
      description: "在 https://lurkapi.com/login 的控制台创建 API 密钥，请求通过 x-api-key 请求头发送。",
    },
  },
};
