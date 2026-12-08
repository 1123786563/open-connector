import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "NiftyImages",
  description: "个性化邮件图片、动态组件与互动分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "NIFTYIMAGES_API_KEY",
      description:
        "NiftyImages API 密钥，随 ApiKey 请求头发送。登录 https://ux.niftyimages.com 后，打开“设置”并选择“我的 API 密钥”以创建或查看密钥。API 参考：https://api.niftyimages.com/images",
    },
  },
};
