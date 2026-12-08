import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Xweather",
  description: "面向位置应用的天气实况与预报数据",
  auth: {
    api_key: {
      label: "客户端密钥",
      placeholder: "XWEATHER_CLIENT_SECRET",
      description:
        "Xweather API 客户端密钥，作为 client_secret 查询参数传递。在 Xweather Apps 部分注册应用以获取访问 ID 和密钥：https://www.xweather.com/docs/weather-api/getting-started",
    },
  },
};
