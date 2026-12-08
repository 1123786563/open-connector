import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Givebutter",
  description: "筹款活动、捐赠者档案与捐款跟踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "GIVEBUTTER_API_KEY",
      description:
        "Givebutter API 密钥，作为 Authorization 请求头中的 Bearer 令牌发送。在 Givebutter 仪表板中创建和管理 API 密钥：https://dashboard.givebutter.com/",
    },
  },
};
