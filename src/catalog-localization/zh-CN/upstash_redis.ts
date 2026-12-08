import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Upstash Redis",
  description: "支持 HTTP 访问的无服务器 Redis 数据存储",
  auth: {
    custom_credential: {
      fields: {
        restUrl: {
          label: "REST URL",
          placeholder: "https://your-database.upstash.io",
          description: "Upstash 控制台中 Upstash Redis 数据库显示的 HTTPS REST URL。仅支持官方 upstash.io 端点。",
        },
        restToken: {
          label: "REST 令牌",
          placeholder: "您的 Upstash REST 令牌",
          description:
            "Upstash Redis REST 令牌，作为 Bearer 令牌发送。标准令牌用于扫描和写入操作；只读令牌支持 get、exists 和 ttl。",
        },
      },
    },
  },
};
