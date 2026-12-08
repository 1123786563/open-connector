import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "OnePageCRM",
  description: "销售联系人、商机跟踪与跟进管理",
  auth: {
    custom_credential: {
      fields: {
        userId: {
          label: "用户 ID",
          placeholder: "ONEPAGECRM_USER_ID",
          description:
            "OnePageCRM user_id，用作 Basic Auth 用户名。登录后在 OnePageCRM 的 API 配置选项卡中查找：https://app.onepagecrm.com/app/api。",
        },
        apiKey: {
          label: "API 密钥",
          placeholder: "ONEPAGECRM_API_KEY",
          description:
            "OnePageCRM API 密钥，用作 Basic Auth 密码。在 OnePageCRM 的 API 配置选项卡中查看或重新生成：https://app.onepagecrm.com/app/api。",
        },
      },
    },
  },
};
