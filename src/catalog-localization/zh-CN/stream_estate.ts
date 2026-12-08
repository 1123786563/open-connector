import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Stream Estate",
  description: "房源搜索与相似房产查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "STREAM_ESTATE_API_KEY",
      description:
        "通过 X-API-KEY 请求头发送的 Stream Estate API 密钥。注册后在账户设置中创建密钥：https://stream.estate/signup。",
    },
  },
};
