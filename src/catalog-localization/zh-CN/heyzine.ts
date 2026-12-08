import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Heyzine",
  description: "交互式电子翻页书与在线出版分享",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "heyzine_api_key",
      description:
        "Heyzine API 密钥，通过 Authorization: Bearer <token> 头发送。登录或注册开发者页面以查看：https://heyzine.com/developers#apikey。",
    },
  },
};
