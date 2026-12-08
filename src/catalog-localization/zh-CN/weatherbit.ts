import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Weatherbit",
  description: "天气观测与逐日逐小时预报",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WEATHERBIT_API_KEY",
      description:
        "Weatherbit API 密钥，作为 key 查询参数发送。在 https://www.weatherbit.io/account/create 注册或登录，然后使用账户仪表板中显示的 API 密钥。",
    },
  },
};
