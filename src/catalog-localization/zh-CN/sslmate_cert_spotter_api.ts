import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Cert Spotter",
  description: "证书透明日志监控与域名证书签发追踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sslmate_api_key",
      description:
        "用于 Cert Spotter 的 SSLMate API 密钥，通过 Authorization Bearer 请求头使用。可在您的 SSLMate API 密钥页面找到：https://sslmate.com/account/api_keys",
    },
  },
};
