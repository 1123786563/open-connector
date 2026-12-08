import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "RAWG",
  description: "电子游戏搜索、资料、截图与商店信息",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "RAWG_API_KEY",
      description: "RAWG API 密钥，作为 key 查询参数传递。从 https://rawg.io/apidocs 获取。",
    },
  },
};
