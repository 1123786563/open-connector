import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SiteSpeakAI",
  description: "基于业务内容与知识训练的网站聊天机器人",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "YOUR_API_TOKEN",
      description:
        "SiteSpeakAI API 令牌，随 Authorization Bearer 请求头发送。可从您的 SiteSpeakAI 账户页面生成：https://sitespeak.ai/user/api-tokens",
    },
  },
};
