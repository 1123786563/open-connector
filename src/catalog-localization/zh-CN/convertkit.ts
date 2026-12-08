import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Kit",
  description: "管理订阅者并接收订阅事件。",
  auth: {
    api_key: {
      label: "API 密钥",
      description:
        "在 Kit Account Settings > Developer > Add a new key 创建 V4 API key：https://developers.kit.com/api-reference/authentication。",
    },
  },
};
