import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Formaloo",
  description: "无代码表单、问卷与数据业务应用",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "FORMALOO_API_KEY",
      description:
        "Formaloo API 密钥，作为 x-api-key 发送。可在个人资料菜单的“API 密钥”下找到：https://help.formaloo.com/en/articles/9310643-formaloo-api-documentation",
    },
  },
};
