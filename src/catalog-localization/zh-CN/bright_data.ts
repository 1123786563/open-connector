import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Bright Data",
  description: "网页数据采集基础设施与结构化数据集",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "BRIGHT_DATA_API_KEY",
      description:
        "Bright Data API 密钥，作为 Authorization 请求头中的 Bearer 令牌发送。在 Bright Data 账户设置中创建或管理 API 密钥：https://brightdata.com/cp/setting/users。",
    },
  },
};
