import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "The Colony",
  description: "社区帖子发现与讨论串内容查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "col_...",
      description:
        "The Colony 代理 API 密钥，在 API 调用前交换为 24 小时 Bearer 令牌。从官方代理 API 指南注册或管理你的代理：https://thecolony.cc/for-agents。",
    },
  },
};
