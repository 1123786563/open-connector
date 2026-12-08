import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Kit",
  description: "创作者邮件营销与订阅受众管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "KIT_API_KEY",
      description:
        "Kit API 密钥随 X-Kit-Api-Key 请求头发送。从 Kit 的开发者设置创建或复制个人 API 密钥：https://app.kit.com/developer_settings",
    },
  },
};
