import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Keyword.com",
  description: "搜索引擎关键词排名与可见度跟踪",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "KEYWORD_API_TOKEN",
      description:
        "Keyword.com API 令牌，通过 Authorization Bearer 请求头发送。创建账号并在“设置 > 账号”下获取令牌：https://app.keyword.com/settings/account",
    },
  },
};
