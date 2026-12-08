import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "WhoisFreaks",
  description: "域名注册情报与可注册状态查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WHOISFREAKS_API_KEY",
      description:
        "随 apiKey 查询参数传递的 WhoisFreaks API 密钥。登录你的仪表板从 https://whoisfreaks.com/documentation/ 复制。",
    },
  },
};
