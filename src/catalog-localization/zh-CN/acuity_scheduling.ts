import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Acuity Scheduling",
  description: "在线预约、日历安排与客户登记",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ACUITY_API_KEY",
      description:
        "Acuity Scheduling API 密钥，用作 HTTP Basic 密码。在此创建或查看：https://secure.acuityscheduling.com/app.php?action=settings&key=api",
    },
  },
};
