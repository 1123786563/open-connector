import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "快递100",
  description: "物流轨迹查询与快递上门寄件",
  auth: {
    api_key: {
      label: "授权 Key",
      placeholder: "KUAIDI100_KEY",
      description:
        "快递100 授权 key。请在 API 开放平台的“授权参数”页面获取：https://api.kuaidi100.com/manager/v2/query/overview。",
    },
  },
};
