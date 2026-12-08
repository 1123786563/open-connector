import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Fireberry",
  description: "支持自定义的 CRM 与企业联系人管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "fireberry_api_key",
      description:
        "在 tokenid 头中发送的 Fireberry API 密钥。从 Fireberry 开发者和 API 设置中创建或查看 API 凭据，文档见 https://developers.fireberry.com/reference/getting-started-with-rest-api。",
    },
  },
};
