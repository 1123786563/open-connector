import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "sevdesk",
  description: "企业会计与客户联系人记录管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "32 位十六进制令牌",
      description:
        "sevdesk API 令牌，作为 Authorization 请求头的值发送。可从官方 sevdesk API 文档的“身份验证和授权”部分获取，其中包含 sevdesk 管理员的令牌查找流程：https://api.sevdesk.de/#section/Authentication-and-Authorization",
    },
  },
};
