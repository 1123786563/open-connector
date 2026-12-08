import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "KEYZY",
  description: "软件许可、客户注册与订阅访问管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "KEYZY_API_KEY",
      description:
        "在 KEYZY 的 App Keys 页面创建密钥。连接时仅检查字段，首次业务请求验证权限。设置说明：https://www.keyzy.io/docs/getting-started/setting-up-for-sale/",
    },
  },
};
