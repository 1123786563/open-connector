import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "DialMyCalls",
  description: "批量呼叫、消息发送与联系人分组管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "dialmycalls_api_key",
      description:
        "DialMyCalls API 密钥，用作 HTTP Basic 认证用户名。可在 DialMyCalls 账户的 API Info 下找到：https://www.dialmycalls.com/api-documentation#request",
    },
  },
};
