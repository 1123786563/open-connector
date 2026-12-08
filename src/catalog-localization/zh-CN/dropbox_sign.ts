import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Dropbox Sign",
  description: "电子签名请求、模板与签署记录",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DROPBOX_SIGN_API_KEY",
      description:
        "Dropbox Sign API 密钥，用作 Basic Auth 用户名。可在 Dropbox Sign API 设置页面的 API 标签下创建或查看 API 密钥：https://app.hellosign.com/home/myAccount?current_tab=integrations#api。",
    },
  },
};
