import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Cuttly",
  description: "短链接创建与点击数据统计",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CUTTLY_API_KEY",
      description:
        "Cuttly API 密钥，随 key 查询参数传递。可在 API 文档中描述的编辑账户页面生成：https://cutt.ly/api-documentation/cuttly-links-api",
    },
  },
};
