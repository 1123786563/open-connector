import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Paymo",
  description: "项目管理、任务协同与客户工作跟踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PAYMO_API_KEY",
      description:
        "Paymo API 密钥，用作 Basic Auth 用户名。从 Paymo 我的账户生成：https://app.paymoapp.com/#Paymo.module.myaccount/",
    },
  },
};
