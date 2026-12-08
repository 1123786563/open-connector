import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TrawlingWeb",
  description: "通过索引文章搜索监测新闻与博客",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "TRAWLINGWEB_API_TOKEN",
      description:
        "TrawlingWeb API 令牌，作为 token 查询参数发送。通过官方 FeedScale 控制台登录或创建账户：https://console.trawlingweb.app/login，然后从仪表板复制令牌。",
    },
  },
};
