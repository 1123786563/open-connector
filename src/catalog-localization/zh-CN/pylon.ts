import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Pylon",
  description: "结合客户账户与会话信息的企业客户支持",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "pylon_api_token",
      description:
        "Pylon API 令牌，作为 Bearer 令牌发送。在 Pylon 仪表板的“设置”->“API 令牌”下生成：https://app.usepylon.com/settings/api-tokens。",
    },
  },
};
