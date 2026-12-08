import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "StatusCake",
  description: "网站运行状态监控与可用性测试",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "statuscake_api_token",
      description:
        "StatusCake API 令牌与 Authorization Bearer 标头一起使用。从 StatusCake 账户面板查看或管理，如 https://developers.statuscake.com/guides/api/authentication/ 所述。",
    },
  },
};
