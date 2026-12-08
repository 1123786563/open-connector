import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Freshdesk",
  description: "客户支持工单与服务对话管理",
  auth: {
    api_key: {
      label: "API 密钥",
      description:
        "用作 Basic Auth 用户名的 Freshdesk API 密钥。可在个人资料设置 > 查看 API 密钥中找到：https://support.freshdesk.com/support/solutions/articles/215517-how-to-find-your-api-key。",
    },
  },
};
