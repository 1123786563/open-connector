import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Adyntel",
  description: "广告库数据与付费及自然搜索关键词研究",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "adyntel_api_key",
      description:
        "Adyntel API 密钥，在 JSON API 请求中作为 api_key 字段发送。可在 Adyntel 个人资料的 Integrations 下找到：https://docs.adyntel.com/authorization。",
    },
  },
};
