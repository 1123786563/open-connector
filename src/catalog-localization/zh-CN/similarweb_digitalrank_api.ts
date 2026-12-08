import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Similarweb",
  description: "网站排名与搜索排名追踪分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SIMILARWEB_API_KEY",
      description:
        "Similarweb API 密钥，随 api_key 查询参数发送。在设置 > 账户 > API 中生成：https://developers.similarweb.com/docs/get-api-key",
    },
  },
};
