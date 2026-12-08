import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MX",
  description: "金融数据连接与平台用户管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MX_API_KEY",
      description:
        "MX Platform API 密钥，用作 Basic Auth 密码。从 MX 客户端仪表盘 > API 密钥查看或复制开发和生产密钥：https://docs.mx.com/resources/client-dashboard/manage-api-keys。",
    },
  },
};
