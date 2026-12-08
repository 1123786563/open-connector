import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "1Password",
  description: "安全凭据保险库与团队密码管理",
  auth: {
    api_key: {
      label: "Connect 访问令牌",
      placeholder: "eyJ...",
      description:
        "1Password Connect 访问令牌，通过 Authorization: Bearer 请求头发送。您可以在 1Password Connect Server 设置中创建或复制它：https://developer.1password.com/docs/connect/get-started。",
    },
  },
};
