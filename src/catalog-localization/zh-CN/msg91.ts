import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MSG91",
  description: "企业消息与一次性密码验证",
  auth: {
    api_key: {
      label: "认证密钥",
      placeholder: "MSG91_AUTHKEY",
      description:
        "MSG91 authkey，用于官方短信和 OTP API。登录 MSG91 控制面板查看或创建 API 密钥：https://control.msg91.com/signin/。",
    },
  },
};
