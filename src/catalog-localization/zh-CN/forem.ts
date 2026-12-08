import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Forem",
  description: "支持文章与分层讨论的社区发布平台",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "forem_api_key",
      description:
        "Forem API 密钥，通过 api-key 请求头发送。对于 DEV，从 DEV 扩展设置页面生成：https://dev.to/settings/extensions。",
    },
  },
};
