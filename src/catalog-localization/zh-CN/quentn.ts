import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Quentn",
  description: "营销联系人管理与客户沟通自动化",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "QUENTN_API_KEY",
      description:
        "Quentn API 密钥，随 Authorization: Bearer 请求头发送。在您的 Quentn 系统中的“设置 > API 信息”中创建或复制 API 密钥：https://help.quentn.com/hc/en-150/articles/4517564565649-Requests",
    },
  },
};
