import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "GIPHY",
  description: "动态 GIF 与贴纸的发现和分享",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "giphy_api_key",
      description:
        "GIPHY API 密钥，作为 api_key 查询参数传递。在 GIPHY 开发者仪表板中创建应用：https://developers.giphy.com/dashboard/。",
    },
  },
};
