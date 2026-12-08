import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ipstack",
  description: "提供时区与网络信息的 IP 地理定位",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "IPSTACK_API_KEY",
      description:
        "ipstack API 密钥，作为 access_key 查询参数发送。可在 APILayer 账户的 API 密钥页面找到：https://apilayer.com/docs/article/managing-api-keys",
    },
  },
};
