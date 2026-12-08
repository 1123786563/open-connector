import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SmartRecruiters",
  description: "招聘职位管理与候选人追踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SMARTRECRUITERS_API_KEY",
      description:
        "SmartRecruiters API 密钥，随 X-SmartToken 请求头发送。可在自定义应用的凭据管理器中生成：https://www.smartrecruiters.com/settings/administration/app-management/custom-applications",
    },
  },
};
