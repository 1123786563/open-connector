import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "IPLocate",
  description: "IP 地址位置与网络信息查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "IPLOCATE_API_KEY",
      description:
        "随 X-API-Key 请求头发送的 IPLocate API 密钥。在 https://www.iplocate.io/signup 创建免费账户并获取密钥。",
    },
  },
};
