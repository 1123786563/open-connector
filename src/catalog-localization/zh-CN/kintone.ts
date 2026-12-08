import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Kintone",
  description: "自定义业务应用与协作数据管理",
  auth: {
    api_key: {
      label: "用户 API 令牌",
      placeholder: "cy.s.api1...",
      description:
        "随 Authorization: Bearer 请求头发送的 Kintone 用户 API 令牌。可在 Kintone 系统管理设置中生成：https://kintone.dev/en/docs/common/user-api/overview/user-api-overview/#api-token-authentication。",
    },
  },
};
