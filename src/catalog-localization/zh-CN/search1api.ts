import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Search1API",
  description: "网页搜索、结构化提取与整站内容抓取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "Search1API 密钥",
      description: "登录 https://app.s1.dev，在 API Keys 中创建密钥。连接时查询余额，不消耗额度。",
    },
  },
};
