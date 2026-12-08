import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Statuspage",
  description: "服务状态页面与事故信息发布管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "STATUSPAGE_API_TOKEN",
      description:
        "Statuspage API 令牌随 Authorization: OAuth 标头发送。从 Statuspage 账户 API 信息页面创建或复制令牌：https://manage.statuspage.io/account/api-info。",
    },
  },
};
