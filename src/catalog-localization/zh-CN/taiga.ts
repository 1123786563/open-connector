import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Taiga",
  description: "敏捷项目规划与团队协作管理",
  auth: {
    custom_credential: {
      fields: {
        baseUrl: {
          label: "Taiga 实例 URL",
          placeholder: "https://api.taiga.io",
          description:
            "Taiga API 实例的公共 URL。使用 https://api.taiga.io 对应 Taiga Cloud。连接器会附加 /api/v1，并拒绝私有或本地网络目标。",
        },
        username: {
          label: "用户名或邮箱",
          description: "用于登录此 Taiga 实例的用户名或邮箱。",
        },
        password: {
          label: "密码",
          description:
            "用于通过 /api/v1/auth 获取短期 Taiga API 令牌的密码。它作为加密的连接器凭据存储，绝不会由操作返回。",
        },
      },
    },
  },
};
