import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Snappy",
  description: "通过精选礼品集合与商品选项开展企业赠礼",
  auth: {
    api_key: {
      label: "API 密钥",
      description:
        "在公司设置的 Sharing & Access > API Access 创建标准 API 密钥：https://login.snappy.com/company-settings/general。启用 accounts:read 用于连接验证，products:read 和 collections:read 用于目录查询。不支持要求 mTLS 的密钥。",
    },
  },
};
