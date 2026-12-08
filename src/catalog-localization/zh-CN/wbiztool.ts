import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Wbiztool",
  description: "面向联系人与群组的 WhatsApp 定时消息",
  auth: {
    api_key: {
      label: "API 密钥",
      description:
        "在所选工作区的 Settings → API Keys 创建 API 密钥：https://wbiztool.com/settings/#api-keys。搭配同一工作区的 API Client ID 使用。",
    },
  },
};
