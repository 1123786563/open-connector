import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AroFlo",
  description: "工程及服务企业的工单、客户与员工管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "AF.12345xyz",
      description:
        "AroFlo API 令牌，用于 Authorization Bearer 请求头。可在站点管理 > AroFlo API 中生成，详见 https://docs.api.aroflo.com/guides/authentication/。",
    },
  },
};
