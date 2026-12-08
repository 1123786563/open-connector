import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Wufoo",
  description: "在线表单构建与提交数据收集",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WUFOO_API_KEY",
      description:
        "Wufoo API 密钥，用作 HTTP Basic 认证的用户名。在表单管理器中，打开表单旁的“更多 > API 信息”：https://app.wufoo.com/#/form-manager",
    },
  },
};
