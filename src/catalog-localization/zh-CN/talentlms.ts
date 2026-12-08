import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TalentLMS",
  description: "在线学习、课程与学员资料管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "talentlms_api_key",
      description:
        "TalentLMS API 密钥随 X-API-Key 标头发送。在 TalentLMS 的账户与设置 > 集成 > API 下启用 API 并生成密钥：https://help.talentlms.com/hc/en-us/articles/9651527213468-Can-I-integrate-my-site-with-TalentLMS-Do-you-offer-an-API。",
    },
  },
};
