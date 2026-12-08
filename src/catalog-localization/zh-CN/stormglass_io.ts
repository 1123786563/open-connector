import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Stormglass",
  description: "按地理位置查询天气预测与海洋潮汐数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "STORMGLASS_API_KEY",
      description:
        "Stormglass API 密钥，通过 Authorization 请求头发送。在 https://dashboard.stormglass.io/register 注册或登录，然后从 Stormglass 仪表板复制 API 密钥。",
    },
  },
};
