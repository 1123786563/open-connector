import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TicketSource",
  description: "活动票务、场馆与演出日程信息",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "skl-xxxxxxxxxx",
      description:
        "TicketSource API 密钥，作为 Bearer 令牌发送。从 TicketSource 账户的设置 > API 中复制：https://help.ticketsource.com/en/article/api-integration-10o5gun/。",
    },
  },
};
