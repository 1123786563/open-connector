import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Short.io",
  description: "品牌网址缩短与链接信息管理",
  auth: {
    api_key: {
      label: "Secret API 密钥",
      placeholder: "short_io_secret_key",
      description:
        "Short.io Secret API 密钥与 Authorization 请求头一起使用。在 Short.io 的集成与 API 下创建：https://developers.short.io/docs/creating-an-api-key。",
    },
  },
};
