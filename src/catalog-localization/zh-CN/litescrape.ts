import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Litescrape",
  description: "跨网页平台的结构化搜索与数据提取",
  auth: {
    api_key: {
      label: "API Key",
      description:
        "在 https://litescrape.com/dashboard 获取 API Key。连接时仅检查密钥状态与剩余调用次数，不执行收费搜索。",
    },
  },
};
