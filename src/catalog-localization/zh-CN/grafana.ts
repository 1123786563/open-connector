import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Grafana",
  description: "运维看板、数据可视化与告警管理",
  auth: {
    api_key: {
      label: "服务账户令牌",
      placeholder: "GRAFANA_SERVICE_ACCOUNT_TOKEN",
      description:
        "Grafana 服务账户令牌，作为 Bearer 令牌发送。请在“管理 > 用户和访问 > 服务账户”中创建：https://grafana.com/docs/grafana/latest/administration/service-accounts/",
    },
  },
};
