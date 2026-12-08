import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Buttondown",
  description: "邮件通讯发布与订阅者名单管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "BUTTONDOWN_API_KEY",
      description:
        "Buttondown API 密钥，以 Authorization: Token <api_key> 形式传递。请在 Buttondown API 请求页面查找：https://buttondown.com/requests。",
    },
  },
};
