import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "OpenSea",
  description: "NFT 发现、系列数据与市场挂单",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "opensea_api_key",
      description:
        "OpenSea API 密钥，通过 x-api-key 请求头发送。可从官方 API 密钥页面创建或查看：https://docs.opensea.io/reference/api-keys",
    },
  },
};
