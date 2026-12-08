import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CallRail",
  description: "营销来电追踪与表单提交记录",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CALLRAIL_API_KEY",
      description:
        "CallRail API 密钥，用于 Authorization: Token token 请求头。从 CallRail 账户的集成设置中创建或查看 API 密钥：https://support.callrail.com/hc/en-us/articles/5712444672909-CallRail-s-API-documentation。",
    },
  },
};
