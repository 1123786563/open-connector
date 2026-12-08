import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Foxit Cloud API",
  description: "云端 PDF 处理与异步文档转换",
  auth: {
    custom_credential: {
      fields: {
        clientId: {
          label: "客户端 ID",
          description:
            "Foxit Cloud API 客户端 ID。在 Foxit Cloud API 开发者控制台创建项目，然后从 https://cloudapi.fuxinsoft.cn/dev-console/project 复制客户端 ID。",
        },
        secret: {
          label: "客户端密钥",
          description:
            "Foxit Cloud API 客户端密钥。在 Foxit Cloud API 开发者控制台创建项目，然后从 https://cloudapi.fuxinsoft.cn/dev-console/project 复制密钥。",
        },
      },
    },
  },
};
