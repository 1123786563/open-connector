import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ERPNext",
  description: "企业资源计划与结构化业务单据管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "api_key",
      description:
        "ERPNext API 密钥，用于 token 认证。可在用户记录的 API 访问部分生成，详见 Frappe REST API 文档：https://docs.frappe.io/framework/user/en/api/rest",
    },
  },
};
