import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "EchoTik",
  description: "TikTok 电商商品、达人与销售趋势研究",
  auth: {
    custom_credential: {
      fields: {
        username: {
          label: "API 用户名",
          placeholder: "ECHOTIK_USERNAME",
          description:
            "用于 HTTP Basic 认证的 EchoTik API 用户名。在 https://echotik.live/platform/api-keys 创建或查看凭据对。",
        },
        password: {
          label: "API 密码",
          placeholder: "ECHOTIK_PASSWORD",
          description:
            "与 API 用户名配对的 EchoTik API 密码。在 https://echotik.live/platform/api-keys 创建或查看凭据对。",
        },
      },
    },
  },
};
