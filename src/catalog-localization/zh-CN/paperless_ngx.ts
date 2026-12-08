import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Paperless-ngx",
  description: "扫描件与数字文档的可搜索档案库",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "Paperless-ngx API 令牌",
      description:
        "Paperless-ngx API 令牌，以 Authorization: Token 头发送。在实例的用户下拉菜单中打开“我的资料”(例如 https://paperless.example.com/profile)，点击圆形箭头按钮即可创建或重新生成。也可以通过 POST /api/token/ 签发，或在 Django 管理后台中管理。API 参考文档：https://docs.paperless-ngx.com/api/。",
    },
  },
};
