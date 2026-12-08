import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SecurityTrails",
  description: "基于 DNS、子域名与证书记录的域名情报",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SECURITYTRAILS_API_KEY",
      description:
        "在 APIKEY 请求头中发送的 SecurityTrails API 密钥。在您的凭据页面创建或查看：https://securitytrails.com/app/account/credentials",
    },
  },
};
