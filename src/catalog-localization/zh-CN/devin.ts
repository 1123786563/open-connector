import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Devin",
  description: "自主编程会话与软件开发任务执行",
  auth: {
    api_key: {
      label: "服务用户 API 密钥",
      placeholder: "cog_xxxxxxxxxx",
      description:
        "Devin 服务用户 API 密钥，在 Authorization Bearer 头中发送。可从 Devin 设置 > 服务用户 创建服务用户并生成其 API 密钥：https://docs.devin.ai/api-reference/authentication。",
    },
  },
};
