import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Kaonavi",
  description: "员工信息、人才档案与人事管理",
  auth: {
    custom_credential: {
      fields: {
        consumerKey: {
          label: "Consumer Key",
          description:
            "在 Kaonavi 管理员后台的“管理者機能トップ > 公開 API v2 情報 > 認証情報”获取 Consumer Key。操作权限默认全部关闭，请启用所需资源的访问权限。官方说明：https://developer.kaonavi.jp/api/v2.0/index.html",
        },
        consumerSecret: {
          label: "Consumer Secret",
          description:
            "在同一认证信息页面复制配对的 Consumer Secret。Connector 会自动申请临时访问令牌。官方说明：https://developer.kaonavi.jp/api/v2.0/index.html",
        },
      },
    },
  },
};
