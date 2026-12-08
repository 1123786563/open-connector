import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SupportBee",
  description: "客户支持工单与共享服务请求管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "supportbee_api_token",
      description:
        "SupportBee API 令牌，作为 Authorization Bearer 令牌发送。在 SupportBee 工作台中点击个人头像，然后选择 API 令牌即可找到：https://supportbee.com/docs/api/api",
    },
  },
};
