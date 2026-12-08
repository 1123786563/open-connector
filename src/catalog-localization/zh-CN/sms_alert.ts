import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SMS Alert",
  description: "短信通知与一次性密码生成验证",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sms_alert_api_key",
      description:
        "SMS Alert API 密钥，作为 apikey 查询参数发送。登录 SMS Alert，打开“开发者”，然后进入“API 密钥”查看或创建：https://kb.smsalert.co.in/knowledgebase/api-kit/",
    },
  },
};
