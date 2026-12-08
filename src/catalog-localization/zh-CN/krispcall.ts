import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "KrispCall",
  description: "云端企业电话与共享联系人管理",
  auth: {
    custom_credential: {
      fields: {
        clientId: {
          label: "客户端 ID",
          placeholder: "KRISPCALL_CLIENT_ID",
          description:
            "来自“设置 > 公共 API”的 KrispCall 客户端 ID。从 KrispCall 开发者设置创建或复制 API 凭据：https://developer.krispcall.com/docs/getting-started。",
        },
        clientSecret: {
          label: "客户端密钥",
          placeholder: "KRISPCALL_CLIENT_SECRET",
          description:
            "与客户端 ID 配对的 KrispCall 客户端密钥。从 KrispCall 的“设置 > 公共 API”复制：https://developer.krispcall.com/docs/getting-started。",
        },
      },
    },
  },
};
