import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Google Ads",
  description: "在线广告投放与广告表现衡量",
  auth: {
    oauth2: {
      fields: {
        customerId: {
          label: "客户 ID",
          description: "大多数读取和变更请求使用的 Google Ads 客户 ID。",
        },
      },
    },
  },
};
