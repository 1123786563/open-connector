import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Referral Rock",
  description: "客户推荐计划与成员业绩追踪",
  auth: {
    api_key: {
      label: "公共 API 密钥",
      placeholder: "PUBLIC_API_KEY",
      description:
        "Referral Rock 公共 API 密钥，用作 HTTP Basic 用户名。请在 https://app.referralrock.com/clientadmin/integrations/apikeys 生成",
    },
  },
};
