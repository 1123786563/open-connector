import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Fillout",
  description: "在线表单、问卷与提交数据管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "fillout_api_key",
      description:
        "用于 Authorization Bearer 头的 Fillout API 密钥。请在 Fillout 的“账户设置 > 开发者设置”中创建：https://build.fillout.com/settings/developer。",
    },
  },
};
