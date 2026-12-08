import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Addressfinder",
  description: "澳大利亚和新西兰地址补全与验证",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ADDRESSFINDER_API_KEY",
      description:
        "Addressfinder API 密钥，作为 key 查询参数发送。可在 Addressfinder Portal 项目凭据中找到：https://portal.addressfinder.net/。",
    },
  },
};
