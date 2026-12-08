import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Sanity",
  description: "支持数据查询的结构化内容管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "sk...",
      description:
        "Sanity robot 或个人令牌，以 Bearer 凭据发送。在 Settings > API > Tokens 创建项目令牌：https://www.sanity.io/docs/content-lake/http-auth",
    },
  },
};
