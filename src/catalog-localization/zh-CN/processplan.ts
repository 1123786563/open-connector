import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ProcessPlan",
  description: "通过流程模板与任务分配实现业务自动化",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "PROCESSPLAN_API_TOKEN",
      description:
        "ProcessPlan API 令牌，随 tkn_id 请求头发送。从 ProcessPlan 用户个人资料创建令牌：https://processplan.com/docs/api-documentation/authentication/。",
    },
  },
};
