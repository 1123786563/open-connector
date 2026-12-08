import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TalentHR",
  description: "人力资源管理与员工事务管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "talenthr_api_key",
      description:
        "TalentHR API 密钥用作 Basic Auth 用户名。在 TalentHR 的设置 > 域设置 > API 下生成：https://help.talenthr.io/hc/en-us/articles/17627841146909-Can-I-integrate-my-site-with-TalentHR-Do-you-offer-an-API。",
    },
  },
};
