import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TextIt",
  description: "基于联系人、分组与广播的消息工作流",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "TEXTIT_API_TOKEN",
      description:
        "TextIt API 令牌，用于 Authorization: Token <token> 请求头。登录并打开 https://textit.com/api/v2/ 中的官方 API Explorer，以查看或测试 API 请求。",
    },
  },
};
