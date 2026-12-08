import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "esa",
  description: "团队知识协作与持续更新的文档管理",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "ep2_...",
      description:
        "esa PAT v2，通过 Authorization Bearer 头发送。可在 https://esa.io/user/applications/tokens/new 创建。",
    },
  },
};
