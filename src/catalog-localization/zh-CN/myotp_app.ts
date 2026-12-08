import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MyOTP.App",
  description: "一次性密码发送与验证服务",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_MYOTP_APP_API_KEY",
      description:
        "MyOTP.App API 密钥，通过 X-API-Key 请求头发送。请登录并从仪表盘复制 API 密钥：https://myotp.app/dashboard/。",
    },
  },
};
