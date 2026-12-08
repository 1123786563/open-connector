import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SolarWinds Service Desk",
  description: "IT 故障工单、服务请求与资产管理",
  auth: {
    api_key: {
      label: "API Token",
      description:
        "请管理员在用户设置页生成 token。操作说明：https://documentation.solarwinds.com/en/success_center/swsd/content/completeguidetoswsd/token-authentication-for-api-integration.htm。请求使用 X-Samanage-Authorization 头。",
    },
  },
};
