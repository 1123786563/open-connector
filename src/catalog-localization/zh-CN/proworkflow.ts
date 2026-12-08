import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ProWorkflow",
  description: "团队项目规划与工作进度追踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "xxxx-xxxx-xxxx-xxxx-PWFxxxx",
      description:
        "ProWorkflow API 密钥，通过 apikey 请求头发送。在“设置 > 集成 > API 密钥”中创建或查看：https://help.proworkflow.com/en/articles/1817949-how-to-find-your-api-key",
    },
  },
};
