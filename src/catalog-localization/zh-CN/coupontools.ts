import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Coupontools",
  description: "数字优惠券活动与个性化兑换链接",
  auth: {
    api_key: {
      label: "客户端 ID",
      placeholder: "COUPONTOOLS_CLIENT_ID",
      description:
        "Coupontools API 客户端 ID。可在 Coupontools 控制台的 Integrations > JSON API 中查找：https://login.coupontools.com/。",
    },
  },
};
