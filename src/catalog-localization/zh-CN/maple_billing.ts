import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Measure",
  description: "客户计费、订阅定价与托管结账",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "MEASURE_API_TOKEN",
      description:
        "Measure API 令牌，作为 Bearer 令牌发送。在 Measure 仪表盘的“开发者 > API 令牌”下创建 API 令牌：https://docs.getmeasure.com/pages/guides/quickstart-with-api。",
    },
  },
};
