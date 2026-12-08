import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Grist",
  description: "协作式关系型表格与结构化数据管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "grist_api_key",
      description:
        "Grist API 密钥，用于针对 Grist Cloud 的 Authorization Bearer 请求头。请在个人资料设置 > API 中创建：https://support.getgrist.com/rest-api/。",
    },
  },
};
