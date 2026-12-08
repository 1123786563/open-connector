import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "V2EX",
  description: "通过主题、回复与兴趣节点开展社区交流",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "V2EX 个人访问令牌",
      description:
        "用于 API 2.0 请求的 V2EX 个人访问令牌，作为 Bearer 令牌使用。从你的 V2EX 令牌设置中创建或管理令牌：https://www.v2ex.com/settings/tokens。",
    },
  },
};
