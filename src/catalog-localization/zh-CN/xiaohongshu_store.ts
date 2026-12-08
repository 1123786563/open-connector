import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "小红书电商",
  description: "社交电商店铺、订单与库存管理",
  auth: {
    custom_credential: {
      fields: {
        appId: {
          label: "App ID",
          placeholder: "XIAOHONGSHU_APP_ID",
          description: "小红书开放平台应用的 App ID。",
        },
        appSecret: {
          label: "App Secret",
          placeholder: "XIAOHONGSHU_APP_SECRET",
          description: "用于签署 API 请求的应用密钥。",
        },
        accessToken: {
          label: "访问令牌",
          placeholder: "XIAOHONGSHU_ACCESS_TOKEN",
          description: "店铺授权后获得的访问令牌。",
        },
        refreshToken: {
          label: "刷新令牌",
          placeholder: "XIAOHONGSHU_REFRESH_TOKEN",
          description: "用于刷新访问令牌的刷新令牌。",
        },
      },
    },
  },
};
