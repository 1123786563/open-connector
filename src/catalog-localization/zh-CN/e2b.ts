import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "E2B",
  description: "用于执行智能体代码的隔离云沙箱",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "E2B_API_KEY",
      description:
        "用于 X-API-Key 请求头的 E2B API 密钥。在 E2B 控制台创建或查看密钥：https://e2b.dev/dashboard?tab=keys。",
    },
  },
};
