import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Credit Repair Cloud",
  description: "信用修复业务的线索、客户与合作方管理",
  auth: {
    api_key: {
      label: "API 认证密钥",
      placeholder: "CREDIT_REPAIR_CLOUD_API_AUTH_KEY",
      description:
        "Credit Repair Cloud API 认证密钥，作为 apiauthkey 参数发送。登录后打开 API & Automations > API Credentials 查看 API 凭据：https://app.creditrepaircloud.com/webapi。",
    },
  },
};
