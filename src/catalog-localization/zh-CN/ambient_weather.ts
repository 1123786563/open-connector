import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Ambient Weather",
  description: "联网气象站实时测量与历史观测数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ambient_api_key",
      description:
        "Ambient Weather API 密钥，作为 apiKey 查询参数发送。请从 Ambient Weather 账户页面创建：https://ambientweather.net/account。",
    },
  },
};
