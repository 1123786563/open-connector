import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Kaggle",
  description: "数据科学竞赛、数据集、笔记本与模型",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "KAGGLE_KEY",
      description:
        "Kaggle API 密钥，与您的 Kaggle 用户名一起用于旧版 API 密钥认证。可在 Kaggle API 设置中生成令牌：https://www.kaggle.com/settings/api",
    },
  },
};
