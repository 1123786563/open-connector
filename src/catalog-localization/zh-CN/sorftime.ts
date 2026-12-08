import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Sorftime",
  description: "通过 Sorftime API 查询亚马逊与沃尔玛关键词、排名、销量历史和类目。",
  auth: {
    api_key: {
      label: "Account-SK",
      placeholder: "SORFTIME_ACCOUNT_SK",
      description:
        "API 和 CLI 使用的 Sorftime Account-SK。请登录查看或购买 API 访问权限，并在 https://seller.sorftime.com/api 复制您的 Account-SK。",
    },
  },
};
