import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "what3words",
  description: "三词地点地址与地理坐标转换",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WHAT3WORDS_API_KEY",
      description:
        "作为 key 查询参数发送的 what3words API 密钥。在 what3words 开发者控制台中创建或管理密钥：https://developer.what3words.com/public-api。",
    },
  },
};
