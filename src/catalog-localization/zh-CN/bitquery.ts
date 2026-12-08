import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Bitquery",
  description: "区块链数据查询、筛选与链上分析",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "BITQUERY_ACCESS_TOKEN",
      description:
        "Bitquery 访问令牌，作为 Bearer 令牌发送。请在 Bitquery 授权页面生成或复制令牌：https://account.bitquery.io/user/api_v2/access_tokens。",
    },
  },
};
