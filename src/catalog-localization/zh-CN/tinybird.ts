import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Tinybird",
  description: "通过 SQL 与查询端点开展实时数据分析",
  auth: {
    api_key: {
      label: "令牌",
      placeholder: "TINYBIRD_TOKEN",
      description:
        "作为 Authorization Bearer 令牌发送的 Tinybird 令牌。可在 Tinybird 工作区中创建或复制静态令牌，或使用 `tb auth` 显示的令牌：https://www.tinybird.co/docs/forward/core-concepts/tokens",
    },
  },
};
