import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Minerstat",
  description: "加密货币挖矿数据、硬件基准与矿池信息",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MINERSTAT_API_KEY",
      description:
        "Minerstat 开发者 API 密钥，随 X-API-Key 请求头发送。在官方开发者门户中创建或查看密钥：https://api.minerstat.com/dev/login",
    },
  },
};
