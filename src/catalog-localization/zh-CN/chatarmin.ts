import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Chatarmin",
  description: "WhatsApp 客户沟通与团队消息管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CHATARMIN_API_KEY",
      description:
        "Chatarmin API 密钥，作为 Bearer 令牌发送。在您的 Chatarmin 仪表板个人资料设置中找到：https://chatarmin.com/dashboard/profile",
    },
  },
};
