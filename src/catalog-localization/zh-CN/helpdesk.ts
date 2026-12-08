import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "HelpDesk",
  description: "客户支持工单与客服指派管理",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "HELPDESK_PERSONAL_ACCESS_TOKEN",
      description:
        "HelpDesk 个人访问令牌，用作 HTTP Basic Auth 密码。可在开发者控制台的 工具 > 个人访问令牌 下创建，并带有 accounts--my:ro 范围：https://developers.livechat.com/console/。",
    },
  },
};
