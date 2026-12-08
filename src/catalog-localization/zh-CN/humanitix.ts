import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Humanitix",
  description: "活动票务与活动信息管理",
  auth: {
    api_key: {
      label: "公共 API 密钥",
      placeholder: "HUMANITIX_API_KEY",
      description:
        "Humanitix 公共 API 密钥，通过 x-api-key 请求头发送。可在 Humanitix 账户的公共 API 设置中生成：https://help.humanitix.com/en/articles/8888275-public-api-documentation",
    },
  },
};
