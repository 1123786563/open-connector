import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Reply.io",
  description: "通过联系人与触达序列自动开展销售沟通",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "REPLY_IO_API_KEY",
      description:
        "Reply.io API 密钥，作为 Authorization Bearer 令牌发送。在 Reply.io 仪表板的“设置”->“API 密钥”下创建或复制：https://run.reply.io。",
    },
  },
};
