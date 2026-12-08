import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "NewsData.io",
  description: "最新、历史与加密货币新闻搜索",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "NEWSDATA_IO_API_KEY",
      description:
        "NewsData.io API 密钥，作为 apikey 查询参数发送。从 NewsData.io 账户 API 密钥页面查看或管理：https://newsdata.io/api-key。",
    },
  },
};
