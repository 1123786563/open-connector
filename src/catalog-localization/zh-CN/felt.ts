import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Felt",
  description: "协作地图、地理图层与分享控制",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "felt_pat_...",
      description:
        "Felt API 令牌，作为 Bearer 令牌发送。在 Felt 工作区设置的“开发者”选项卡中创建或查看令牌：https://felt.com/maps/latest/developers",
    },
  },
};
