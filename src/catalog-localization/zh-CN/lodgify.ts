import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Lodgify",
  description: "度假租赁房源、预订与价格管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "lodgify_api_key",
      description:
        "Lodgify API 密钥，随 X-ApiKey 请求头发送。在 Lodgify 账户设置中创建或查看 API 密钥：https://docs.lodgify.com/docs/getting-started-1。",
    },
  },
};
