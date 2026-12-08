import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Pointagram",
  description: "通过积分、竞赛、徽章与奖励实现游戏化激励",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "POINTAGRAM_API_KEY",
      description:
        "在 Pointagram 中打开 Settings > Integrations，添加 Custom Integration，选择 Create Credentials 和 Show Key，然后保存。详见 https://www.pointagram.com/custom-api-2-0-gamification/。",
    },
  },
};
