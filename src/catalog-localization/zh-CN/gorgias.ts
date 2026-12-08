import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Gorgias",
  description: "电商客户支持与服务台工单管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "gorgias_api_key",
      description:
        "Gorgias API 密钥，用作 Basic Auth 密码。请在“设置 > 账户 > REST API”中创建或复制：https://docs.gorgias.com/en-US/rest-api-208286",
    },
  },
};
