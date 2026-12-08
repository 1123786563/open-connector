import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Webshare",
  description: "代理服务器访问与网络用量管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "webshare_api_key",
      description:
        "用于 Authorization: Token 头的 Webshare API 密钥。在 Webshare 仪表板中创建或查看 API 密钥：https://dashboard.webshare.io/userapi/keys。",
    },
  },
};
