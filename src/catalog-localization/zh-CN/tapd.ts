import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TAPD",
  description: "软件项目协作、需求、缺陷与迭代管理",
  auth: {
    api_key: {
      label: "API 口令",
      placeholder: "TAPD_API_PASSWORD",
      description:
        "TAPD 企业 API 凭据。公司管理员可在公司管理 > 开放集成 > API 账号管理中获取。参见 https://open.tapd.cn/document/api-doc/API%E6%96%87%E6%A1%A3/API%E9%85%8D%E7%BD%AE%E6%8C%87%E5%BC%95.html",
    },
  },
};
