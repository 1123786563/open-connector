import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SmartSuite",
  description: "通过结构化表格与记录配置业务工作流",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SMARTSUITE_API_KEY",
      description:
        "SmartSuite API 密钥，在 Authorization 请求头中发送。从我的个人资料 > API 密钥生成：https://help.smartsuite.com/en/articles/4855681-generating-an-api-key。",
    },
  },
};
