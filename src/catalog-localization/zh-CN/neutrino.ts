import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Neutrino API",
  description: "联系信息验证、域名检查与 IP 情报",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "NEUTRINO_API_KEY",
      description:
        "Neutrino API 密钥，随 API-Key 请求头发送。可在 Neutrino API 仪表板中查看：https://www.neutrinoapi.com/account/dashboard/",
    },
  },
};
