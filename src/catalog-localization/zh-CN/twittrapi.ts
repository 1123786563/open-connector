import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TwittrAPI",
  description: "跨帖子、账户与社区查询 X 内容",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TWITTRAPI_API_KEY",
      description:
        "在 TwittrAPI 控制台创建 API 密钥。数据请求消耗 TwittrAPI 账户余额。已列出的操作用于查询数据，不发布帖子。",
    },
  },
};
