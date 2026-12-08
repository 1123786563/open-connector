import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Globalping",
  description: "通过全球探测节点进行分布式网络测量",
  auth: {
    api_key: {
      label: "仪表盘令牌",
      placeholder: "gp_...",
      description:
        "Globalping 仪表盘令牌，用于 Authorization Bearer 请求头。请按照此处的说明从仪表盘的令牌页面生成：https://blog.globalping.io/globalping-dashboard-adopt-probes-earn-credits/",
    },
  },
};
