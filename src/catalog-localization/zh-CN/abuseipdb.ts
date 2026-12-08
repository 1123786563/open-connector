import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AbuseIPDB",
  description: "IP 滥用举报与网络地址信誉查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ABUSEIPDB_API_KEY",
      description:
        "AbuseIPDB API 密钥，通过 Key 请求头发送。可在账户页面的 API 设置中获取：https://www.abuseipdb.com/api.html。",
    },
  },
};
