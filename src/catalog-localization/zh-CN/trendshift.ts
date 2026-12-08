import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Trendshift",
  description: "代码仓库热度排名与开发者参与趋势",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "ts_live_...",
      description:
        "Trendshift Signal API 令牌，通过 Authorization Bearer 标头发送。请从官方 Signal 页面订阅并获取访问权限：https://trendshift.io/signal",
    },
  },
};
