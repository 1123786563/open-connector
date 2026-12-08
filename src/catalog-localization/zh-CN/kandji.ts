import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Iru (Kandji)",
  description: "Apple 设备管理与企业配置策略",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "KANDJI_API_TOKEN",
      description:
        "以 Bearer 令牌形式发送的 Kandji 租户级 API 令牌。可在 Kandji Web 应用的“设置 > 访问”中创建：https://support.kandji.io/api。",
    },
  },
};
