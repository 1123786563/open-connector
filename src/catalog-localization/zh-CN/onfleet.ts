import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Onfleet",
  description: "末端配送任务与取件运营管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ONFLEET_API_KEY",
      description:
        "用作 Basic Auth 用户名的 Onfleet API 密钥。可在“配置 > API 与 Webhook”中创建或管理：https://docs.onfleet.com/reference/scope-api-key。",
    },
  },
};
