import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "InfluxDB Cloud",
  description: "云端时序数据存储、查询与写入",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "INFLUX_TOKEN",
      description:
        "InfluxDB Cloud API 令牌，使用 Token 授权方案发送。可在 InfluxDB UI 的 Load Data > API Tokens 中创建：https://docs.influxdata.com/influxdb3/cloud-serverless/admin/tokens/create-token/",
    },
  },
};
