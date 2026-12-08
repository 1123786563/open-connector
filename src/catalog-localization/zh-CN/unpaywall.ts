import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Unpaywall",
  description: "开放获取学术论文发现与访问位置查询",
  auth: {
    custom_credential: {
      fields: {
        email: {
          label: "邮箱",
          placeholder: "researcher@example.com",
          description:
            "您的联系邮箱，每次 Unpaywall REST API 请求都需要作为识别参数。Unpaywall 不需要账户或 API 密钥：https://unpaywall.org/products/api",
        },
      },
    },
  },
};
