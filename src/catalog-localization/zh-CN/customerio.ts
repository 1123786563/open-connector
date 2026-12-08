import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Customer.io",
  description: "基于客户资料与事件的消息自动化",
  auth: {
    custom_credential: {
      fields: {
        siteId: {
          label: "站点 ID",
          placeholder: "CUSTOMERIO_SITE_ID",
          description:
            "Customer.io Track API 站点 ID，用作 Basic Auth 用户名。可在 Track API 密钥页面找到：https://fly.customer.io/settings/api_credentials。",
        },
        apiKey: {
          label: "Track API 密钥",
          placeholder: "CUSTOMERIO_TRACK_API_KEY",
          description:
            "Customer.io Track API 密钥，用作 Basic Auth 密码。可在 Track API 密钥页面创建或查看：https://fly.customer.io/settings/api_credentials。",
        },
      },
    },
  },
};
