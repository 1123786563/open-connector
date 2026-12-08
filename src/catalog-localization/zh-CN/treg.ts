import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Treg",
  description: "查找并调用网页研究、信息补全与团队工具",
  auth: {
    api_key: {
      label: "Treg Token",
      placeholder: "TREG_TOKEN",
      description:
        "在 https://treg.to/app 选择团队，在 API Keys 中复制或创建 Token，并粘贴到此处。工具调用可能消耗该团队的预付额度。",
    },
  },
};
