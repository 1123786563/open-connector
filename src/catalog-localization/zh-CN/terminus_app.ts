import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Terminus App",
  description: "采用统一追踪规范管理营销活动链接",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_API_KEY",
      description:
        "用作 HTTP Basic 用户名的 Terminus App API 密钥。可在账户设置的 API Keys 页面创建并复制：https://app.terminusapp.com/account/api_keys",
    },
  },
};
