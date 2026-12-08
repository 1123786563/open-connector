import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Zorus",
  description: "终端网页安全与基于策略的访问管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "zorus_api_token",
      description:
        "Zorus API 令牌，作为身份模拟令牌通过 Authorization 请求头发送。可在 Zorus 门户的 Integrations > API Access 下生成：https://portal.zorustech.com/integrations/api-keys。",
    },
  },
};
