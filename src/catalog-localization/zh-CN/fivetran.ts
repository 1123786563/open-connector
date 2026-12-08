import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Fivetran",
  description: "自动数据集成与转换流水线管理",
  auth: {
    custom_credential: {
      fields: {
        apiKey: {
          label: "API 密钥",
          placeholder: "FIVETRAN_API_KEY",
          description:
            "在 Fivetran 中创建的作用域或系统 API 密钥。Fivetran 使用 API 密钥和 API Secret，通过 HTTP Basic 认证 REST API 请求：https://fivetran.com/docs/rest-api/getting-started。",
        },
        apiSecret: {
          label: "API Secret",
          placeholder: "FIVETRAN_API_SECRET",
          description:
            "与 Fivetran 作用域或系统 API 密钥配对的 API Secret。请安全存储，因为 Fivetran 仅在生成时显示一次。",
        },
      },
    },
  },
};
