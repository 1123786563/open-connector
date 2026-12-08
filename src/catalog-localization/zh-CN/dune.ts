import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Dune",
  description: "通过 SQL 查询与数据集分析区块链数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DUNE_API_KEY",
      description:
        "Dune API 密钥，随 X-Dune-API-Key 头发送。可在 Dune 的 设置 > API 下创建密钥：https://dune.com/settings/api。",
    },
  },
};
