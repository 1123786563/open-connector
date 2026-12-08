import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "HigherGov",
  description: "政府采购机会、资助与合同授予信息",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "HIGHERGOV_API_KEY",
      description:
        "作为 api_key 查询参数发送的 HigherGov API 密钥。从 HigherGov 账户的 API 页面创建或管理：https://www.highergov.com/api-management/",
    },
  },
};
