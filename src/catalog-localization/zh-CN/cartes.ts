import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Cartes.io",
  description: "支持地点分类标记与说明的共享地图",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "CARTES_IO_API_TOKEN",
      description:
        "Cartes.io API 令牌，通过 Authorization 请求头发送。您可以在 Cartes.io 账户的 API 令牌页面创建或查看 API 令牌：https://app.cartes.io/account/api-token",
    },
  },
};
