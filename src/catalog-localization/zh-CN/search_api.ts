import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SearchApi",
  description: "支持地区选择的结构化搜索引擎结果",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SEARCHAPI_API_KEY",
      description:
        "SearchApi API 密钥，作为 api_key 查询参数传递。登录后在 SearchApi 主页上找到：https://www.searchapi.io/。",
    },
  },
};
