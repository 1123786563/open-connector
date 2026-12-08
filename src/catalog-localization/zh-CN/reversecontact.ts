import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Reverse Contact",
  description: "职业联系人与企业资料补全",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "rc_...",
      description:
        "作为 Bearer token 发送的 Reverse Contact V2 API 密钥。请在 Reverse Contact 控制台的 API 密钥页面创建和管理密钥：https://app.reversecontact.com/docs/public/guides/api-key-management",
    },
  },
};
