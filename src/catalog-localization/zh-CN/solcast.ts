import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Solcast",
  description: "按地理位置查询太阳辐照与天气预测",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SOLCAST_API_KEY",
      description:
        "Solcast API 密钥，通过 Authorization Bearer 头发送。登录 Solcast API 工具包后获取：https://toolkit.solcast.com.au/",
    },
  },
};
