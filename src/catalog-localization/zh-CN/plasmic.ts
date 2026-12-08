import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Plasmic",
  description: "可视化应用构建与结构化内容管理",
  auth: {
    api_key: {
      label: "CMS 令牌",
      placeholder: "PLASMIC_CMS_PUBLIC_OR_SECRET_TOKEN",
      description:
        "Plasmic CMS 令牌，通过 x-plasmic-api-cms-tokens 请求头发送。可在 CMS 设置选项卡中找到 CMS ID、公共令牌和秘密令牌：https://docs.plasmic.app/learn/plasmic-cms-api-reference/#find-your-cms-ids-public-token-and-secret-token",
    },
  },
};
