import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Navigatr",
  description: "数字徽章颁发、验证与凭证管理",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "NAVIGATR_PERSONAL_ACCESS_TOKEN",
      description:
        "在 Navigatr 用户设置的个人访问令牌页面创建令牌：https://navigatr.app/settings/personal-access-tokens/。请求时通过 X-Access-Token 请求头发送。",
    },
  },
};
