import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Meta (Facebook)",
  description: "管理 Facebook Page 帖子，查询 Meta 广告账户、活动和效果报表",
  auth: {
    oauth2: {
      fields: {
        configId: {
          label: "Facebook Login for Business 配置 ID",
          description:
            "在 https://developers.facebook.com/apps/ 的自有 Meta App 中创建 Facebook Login for Business 配置，选择所需页面、广告账户及权限，再填写配置 ID。App ID 和 App Secret 必须属于同一应用。",
        },
      },
    },
    api_key: {
      label: "访问令牌",
      placeholder: "EAAG...",
      description:
        "使用可访问目标资产的用户、系统用户或页面访问令牌。用户或页面令牌可在 https://developers.facebook.com/tools/explorer/ 生成，系统用户令牌可在 https://business.facebook.com/latest/settings 生成。广告查询需要 ads_read，页面发布需要 pages_manage_posts 和 pages_read_engagement；页面令牌仅适用于所属页面。",
    },
  },
};
