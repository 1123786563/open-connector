import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Rosette Text Analytics",
  description: "文本实体、语言、分类与情感分析",
  auth: {
    api_key: {
      label: "Babel Street API 密钥",
      placeholder: "BABELSTREET_API_KEY",
      description:
        "通过 X-BabelStreetAPI-Key 请求头发送的 Babel Street Analytics API 密钥。请在 Babel Street 开发者门户中注册以获取 Analytics API 密钥：https://developer.babelstreet.com/signup",
    },
  },
};
