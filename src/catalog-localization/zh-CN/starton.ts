import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Starton",
  description: "Web3 基础设施与 IPFS 内容发布及固定",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "starton_api_key",
      description:
        "Starton API 密钥随 x-api-key 标头发送。在 Starton 项目开发者设置中创建：https://app.starton.com/projects/default/developer。",
    },
  },
};
