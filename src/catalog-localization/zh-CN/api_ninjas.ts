import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "API Ninjas",
  description: "地点、天气等主题的参考数据查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "api_ninjas_api_key",
      description:
        "用于 X-Api-Key 头的 API Ninjas API 密钥。注册获取密钥或从官方 API 文档中查找：https://api-ninjas.com/api。",
    },
  },
};
