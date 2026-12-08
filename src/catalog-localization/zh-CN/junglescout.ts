import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Jungle Scout",
  description: "亚马逊选品研究、需求估算与关键词数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "JUNGLE_SCOUT_API_KEY",
      description: "Jungle Scout API 密钥。可在 https://members.junglescout.com/#/developer 创建或查看 API 凭据。",
    },
  },
};
