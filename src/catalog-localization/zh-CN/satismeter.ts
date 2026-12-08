import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SatisMeter",
  description: "客户满意度问卷与回复数据分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "satismeter_api_key",
      description:
        "用于 Authorization Bearer 头的 SatisMeter API 密钥。可在 SatisMeter 项目的“设置 > 集成 > API”中找到，详见：https://app.satismeter.com/apidoc",
    },
  },
};
