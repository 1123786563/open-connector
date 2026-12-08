import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Zammad",
  description: "客户支持工单与服务会话管理",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "您的 Zammad 访问令牌",
      description:
        "用于 HTTP Token 认证的 Zammad 用户访问令牌。可在 Zammad 用户配置文件的 Token Access 下创建：https://user-docs.zammad.org/en/latest/extras/user-menu-profile-settings.html#token-access。",
    },
  },
};
