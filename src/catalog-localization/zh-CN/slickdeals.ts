import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Slickdeals",
  description: "购物优惠、优惠券与选购指南查询",
  auth: {
    api_key: {
      label: "联合令牌",
      placeholder: "输入您的 Slickdeals 令牌",
      description:
        "Slickdeals 为 Syndication API 颁发的 Bearer 令牌。请从官方 API 销售页面申请合作伙伴访问权限：https://corp-site.slickdeals.net/api-sales/。",
    },
  },
};
