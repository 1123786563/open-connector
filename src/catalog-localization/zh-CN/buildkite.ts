import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Buildkite",
  description: "持续集成流水线与软件构建编排",
  auth: {
    api_key: {
      label: "API 访问令牌",
      placeholder: "bkua_...",
      description:
        "Buildkite API 访问令牌，用于 Authorization Bearer 请求头。在 https://buildkite.com/user/api-access-tokens 的“个人设置 > API 访问令牌”中创建。",
    },
  },
};
