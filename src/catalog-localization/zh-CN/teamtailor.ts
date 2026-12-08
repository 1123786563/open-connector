import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Teamtailor",
  description: "招聘职位管理与雇主组织信息管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "teamtailor_api_key",
      description:
        "Teamtailor API 密钥随 Authorization: Token token=<key> 标头发送。在 Teamtailor 的设置 > 集成 > API 密钥下管理密钥：https://app.teamtailor.com/app/settings/integrations/api-keys。",
    },
  },
};
