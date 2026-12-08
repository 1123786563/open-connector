import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Karakeep",
  description: "收藏链接、笔记与文件的个人资料库",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ak2_...",
      description:
        "Karakeep API 密钥，以 Authorization Bearer 令牌发送。在你的 Karakeep 实例的“设置 -> API Keys”中创建，例如 https://cloud.karakeep.app/settings/api-keys，并授予完整访问权限。API 参考文档：https://docs.karakeep.app/api/karakeep-api。",
    },
  },
};
