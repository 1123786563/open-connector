import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SocialTap",
  description: "读取社交平台公开资料、帖子、评论、转录文本和广告",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "st_live_...",
      description: "在 https://socialtap.dev/signup/ 注册，从控制台 API keys 创建密钥；通过 x-api-key 请求头发送。",
    },
  },
};
