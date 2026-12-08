import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Formstack Documents",
  description: "文档模板与数据驱动的自动文档生成",
  auth: {
    custom_credential: {
      fields: {
        apiKey: {
          label: "API 密钥",
          placeholder: "FORMSTACK_DOCUMENTS_API_KEY",
          description:
            "用作 HTTP 基本认证用户名的 API 密钥。在 Formstack Documents 中，打开个人资料菜单并选择 API 访问：https://www.webmerge.me/developers/authentication",
        },
        apiSecret: {
          label: "API Secret",
          placeholder: "FORMSTACK_DOCUMENTS_API_SECRET",
          description:
            "与 API 密钥一起生成并用作 HTTP Basic 认证密码的 API Secret。在个人资料菜单 > API 访问下创建或查看该凭据对：https://www.webmerge.me/developers/authentication",
        },
      },
    },
  },
};
