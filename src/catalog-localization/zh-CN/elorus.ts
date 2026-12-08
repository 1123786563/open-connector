import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Elorus",
  description: "企业开票、客户记录与产品管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "elorus_api_key",
      description:
        "Elorus API 密钥，通过 `Authorization: Token <token>` 发送。可在 Elorus Web 应用的用户资料中找到，详见 https://developer.elorus.com/。",
    },
  },
};
