import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "IP2Proxy",
  description: "IP 代理检测与网络风险信息",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "IP2PROXY_API_KEY",
      description:
        "在 IP2Location.io 控制台创建或查看 API 密钥：https://www.ip2location.io/dashboard。密钥通过 key 查询参数发送。",
    },
  },
};
