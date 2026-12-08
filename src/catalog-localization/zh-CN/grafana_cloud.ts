import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Grafana Cloud",
  description: "托管式云可观测性与监控基础设施",
  auth: {
    api_key: {
      label: "云访问策略令牌",
      placeholder: "GRAFANA_CLOUD_ACCESS_POLICY_TOKEN",
      description:
        "Grafana Cloud 访问策略令牌，作为 Bearer 令牌发送。请在 Grafana Cloud 访问策略中创建或查看令牌：https://grafana.com/docs/grafana-cloud/security-and-account-management/authentication-and-permissions/access-policies/",
    },
  },
};
