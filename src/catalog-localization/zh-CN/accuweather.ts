import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "AccuWeather",
  description: "按地点提供天气实况与预报服务",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "Your AccuWeather API key",
      description:
        "AccuWeather API 密钥，作为 Authorization Bearer 令牌发送。登录 AccuWeather 开发者门户，从 Subscriptions 仪表板复制：https://developer.accuweather.com/subscriptions。",
    },
  },
};
