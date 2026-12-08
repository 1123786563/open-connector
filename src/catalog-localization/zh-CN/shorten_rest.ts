import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Shorten.REST",
  description: "短网址别名与目标链接管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "shorten_rest_api_key",
      description:
        "Shorten.REST API 密钥随 x-api-key 标头发送。从 Shorten.REST 仪表盘创建或复制：https://dash.shorten.rest。",
    },
  },
};
