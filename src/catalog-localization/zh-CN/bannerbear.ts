import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Bannerbear",
  description: "基于模板自动生成图片与媒体素材",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "bb_live_...",
      description:
        "Bannerbear 项目 API 密钥或完全访问主 API 密钥，作为 Authorization Bearer 令牌发送。在项目设置中查找项目 API 密钥，或在 https://app.bannerbear.com/account/api_keys 管理主 API 密钥。",
    },
  },
};
