import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Energy Performance Certificates",
  description: "英格兰与威尔士建筑能源证书记录",
  auth: {
    api_key: {
      label: "Bearer Token",
      placeholder: "epc_bearer_token",
      description:
        "用于 Authorization 请求头的 Energy Performance Certificates Bearer token。登录并从您的 GOV.UK EPC 数据账户页面复制：https://get-energy-performance-data.communities.gov.uk/api/my-account。",
    },
  },
};
