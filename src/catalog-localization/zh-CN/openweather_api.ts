import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "OpenWeather",
  description: "天气预报、空气质量与气象数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "OPENWEATHER_API_KEY",
      description:
        "OpenWeather API 密钥，作为 appid 查询参数发送。在 OpenWeather 账户的 API 密钥页面上找到或创建，如 https://openweathermap.org/faq 所述。",
    },
  },
};
