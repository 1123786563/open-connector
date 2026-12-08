import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Discourse",
  description: "支持主题、回复与内容搜索的社区论坛",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DISCOURSE_API_KEY",
      description:
        "Discourse API 密钥，通过 Api-Key 请求头发送。从论坛管理面板创建 API 密钥；官方 API 文档描述了 Api-Key 和 Api-Username 认证方式，参见 https://docs.discourse.org/。",
    },
  },
};
