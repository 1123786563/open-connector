import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Typefully",
  description: "社交媒体写作、草稿管理与定时发布",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TYPEFULLY_API_KEY",
      description:
        "Typefully API 密钥，用于 Authorization Bearer 标头。从 Typefully 设置中生成：https://typefully.com/docs/api",
    },
  },
};
