import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "GageList",
  description: "测量设备清单与校准记录管理",
  auth: {
    custom_credential: {
      fields: {
        clientId: {
          label: "客户端 ID",
          placeholder: "GAGELIST_CLIENT_ID",
          description:
            "用于交换访问令牌的 GageList API 客户端 ID。可通过开发者资源从您的 GageList 账户或支持团队获取 API 凭据：https://gagelist.com/developer-resources/authenticate-with-gagelist/。",
        },
        clientSecret: {
          label: "客户端密钥",
          placeholder: "GAGELIST_CLIENT_SECRET",
          description:
            "与客户端 ID 配对的 GageList API 客户端密钥。可通过开发者资源从您的 GageList 账户或支持团队获取 API 凭据：https://gagelist.com/developer-resources/authenticate-with-gagelist/。",
        },
      },
    },
  },
};
