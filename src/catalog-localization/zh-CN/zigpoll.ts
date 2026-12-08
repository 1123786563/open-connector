import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Zigpoll",
  description: "客户反馈问卷、回答与参与者追踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "zigpoll_private_key",
      description:
        "Zigpoll 私有 API 密钥，通过 Authorization 请求头发送。可在 Zigpoll 控制台的 Integrations > Private Keys 下创建或复制：https://docs.zigpoll.com/web-api。",
    },
  },
};
