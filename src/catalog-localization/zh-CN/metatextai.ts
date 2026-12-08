import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MetatextAI",
  description: "AI 对话安全护栏与策略评估",
  auth: {
    api_key: {
      label: "认证令牌",
      placeholder: "metatext_auth_token",
      description:
        "MetatextAI 认证令牌，用于 guard-api 请求的 Authorization: Bearer <token> 头。从 MetatextAI 控制台的 API/认证令牌设置中创建或复制，详见官方 API 参考：https://docs.metatext.ai/introduction。",
    },
  },
};
