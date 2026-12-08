import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "StatusPal",
  description: "服务状态报告与事故历史追踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "STATUSPAL_API_KEY",
      description:
        "StatusPal API 密钥与 Authorization 标头一起使用。从 StatusPal 个人资料设置的 API 部分复制：https://statuspal.io/admin/profile。",
    },
  },
};
