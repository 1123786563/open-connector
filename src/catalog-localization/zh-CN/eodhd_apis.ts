import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "EODHD APIs",
  description: "证券价格、历史行情与宏观经济参考数据",
  auth: {
    api_key: {
      label: "API Token",
      placeholder: "EODHD_API_TOKEN",
      description:
        "作为 api_token 查询参数发送的 EODHD API token。从您的 EODHD 控制台管理 API 访问权限：https://eodhd.com/cp/settings/api。",
    },
  },
};
