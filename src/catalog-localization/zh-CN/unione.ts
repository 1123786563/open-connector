import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "UniOne",
  description: "支持模板与消息标签的事务邮件发送",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "UniOne API 密钥",
      description:
        "UniOne 用户或项目 API 密钥，用于 X-API-KEY 请求头。在账户设置或项目设置中创建或查看密钥：https://cp.unione.io/en/user/info/api。",
    },
  },
};
