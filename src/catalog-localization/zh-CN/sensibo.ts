import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Sensibo",
  description: "智能空调控制与设备状态监测",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SENSIBO_API_KEY",
      description:
        "Sensibo API 密钥，随 apiKey 查询参数发送。可在账户设置中生成或轮换：https://home.sensibo.com/me/api",
    },
  },
};
