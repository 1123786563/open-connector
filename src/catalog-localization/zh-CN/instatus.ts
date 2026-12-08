import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Instatus",
  description: "公开服务状态页与故障进展沟通",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "instatus_api_key",
      description:
        "Instatus API 密钥，作为 Bearer 令牌随 Authorization 请求头发送。可在用户设置的开发者设置中创建或查看：https://dashboard.instatus.com/developer",
    },
  },
};
