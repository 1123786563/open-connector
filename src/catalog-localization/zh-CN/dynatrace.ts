import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Dynatrace",
  description: "应用可观测性、事件检测与基础设施诊断",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "DYNATRACE_API_TOKEN",
      description:
        "Dynatrace API 令牌，通过 Authorization: Api-Token 请求头发送。可在 Dynatrace 令牌管理中创建或查看访问令牌：https://docs.dynatrace.com/docs/manage/identity-access-management/access-tokens-and-oauth-clients/access-tokens。",
    },
  },
};
