import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "IT Glue",
  description: "IT 文档、资产配置与组织档案管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ITG.**************************",
      description:
        "IT Glue API 密钥，随 x-api-key 请求头发送。可在 IT Glue 的账户 > 设置 > API 密钥中创建：https://help.itglue.kaseya.com/help/Content/1-admin/it-glue-api/getting-started-with-the-it-glue-api.html",
    },
  },
};
