import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "WeatherAPI",
  description: "当前天气、预报与地区天文数据",
  auth: {
    api_key: {
      label: "API 密钥",
      description:
        "作为 key 查询参数传递的 WeatherAPI 密钥。在 https://www.weatherapi.com/signup.aspx 注册，然后按照 https://www.weatherapi.com/docs 中的说明在你的账户下找到 API 密钥。",
    },
  },
};
