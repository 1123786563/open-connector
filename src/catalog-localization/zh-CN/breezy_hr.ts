import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Breezy HR",
  description: "招聘流程、职位发布与候选人跟踪",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "breezy_pat_...",
      description:
        "Breezy HR 个人访问令牌，作为 Authorization 请求头的值发送。在 Breezy HR 公司设置的 Integrations > API 下管理 API 访问：https://developer.breezy.hr/reference/customer-guide",
    },
  },
};
