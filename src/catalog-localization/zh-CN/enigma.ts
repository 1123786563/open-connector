import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Enigma",
  description: "商业实体情报、企业搜索与验证",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "enigma_api_key",
      description:
        "Enigma API 密钥，通过 x-api-key 请求头发送。可在 Enigma API 入门流程中创建：https://developers.enigma.com/docs/getting-started。",
    },
  },
};
