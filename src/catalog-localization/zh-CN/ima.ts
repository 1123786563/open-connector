import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ima 知识库",
  description: "管理笔记与收藏资料的个人知识工作台",
  auth: {
    custom_credential: {
      fields: {
        clientId: {
          label: "客户端 ID",
          description: "IMA OpenAPI 客户端 ID，随 ima-openapi-clientid 请求头发送。请从腾讯 IMA 桌面客户端获取。",
        },
        apiKey: {
          label: "API 密钥",
          description: "IMA OpenAPI API 密钥，随 ima-openapi-apikey 请求头发送。请从腾讯 IMA 桌面客户端获取。",
        },
      },
    },
  },
};
