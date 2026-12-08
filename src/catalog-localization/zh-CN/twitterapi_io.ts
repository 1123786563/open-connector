import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TwitterAPI.io",
  description: "公开 X 帖子搜索与账户数据获取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TWITTERAPI_IO_API_KEY",
      description:
        "用于 X-API-Key 请求头的 TwitterAPI.io API 密钥。从你的 TwitterAPI.io 仪表板创建或复制：https://twitterapi.io/dashboard。",
    },
  },
};
