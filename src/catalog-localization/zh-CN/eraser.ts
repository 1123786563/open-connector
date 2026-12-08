import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Eraser",
  description: "结合技术图表与文字说明的工程文档",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "ERASER_API_TOKEN",
      description:
        "作为 Bearer 令牌发送的 Eraser 团队 API 令牌。请在团队设置的 API 令牌页面生成：https://app.eraser.io/dashboard/all?settings=api-tokens。API 访问需要付费团队。",
    },
  },
};
