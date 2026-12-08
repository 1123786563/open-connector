import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PubMed",
  description: "生物医学文献搜索与引用关系查询",
  auth: {
    api_key: {
      label: "NCBI API 密钥",
      placeholder: "NCBI_API_KEY",
      description:
        "可选的 NCBI API 密钥，作为 api_key 查询参数传递。您可以在 NCBI 账户设置中创建一个，以将默认的 E-utilities 速率限制从每秒 3 次提高到 10 次：https://www.ncbi.nlm.nih.gov/account/settings/。",
    },
  },
};
