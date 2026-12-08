import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "RedFoxHub",
  description: "公开社交媒体内容与账户数据采集",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "REDFOX_API_KEY",
      description:
        "RedFoxHub API 密钥，随 REDFOX_API_KEY 请求头发送。在 https://redfox.hk 注册或登录，然后在密钥管理中创建或查看密钥：https://redfox.hk/settings/api-keys。",
    },
  },
};
