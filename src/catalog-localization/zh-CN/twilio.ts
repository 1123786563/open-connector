import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Twilio",
  description: "通过消息与语音通话实现可编程通信",
  auth: {
    custom_credential: {
      fields: {
        accountSid: {
          label: "账户 SID",
          description:
            "Twilio Account SID，用作 API 路径中的账户标识符。在 https://www.twilio.com/console 的账户信息部分找到。",
        },
        authToken: {
          label: "身份验证令牌",
          description:
            "Twilio Auth Token，用于 Authorization Basic 请求头。在 https://www.twilio.com/console 的账户信息部分找到或轮换。",
        },
      },
    },
  },
};
