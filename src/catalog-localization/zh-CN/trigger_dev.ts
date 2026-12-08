import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Trigger.dev",
  description: "后台任务编排与执行结果追踪",
  auth: {
    api_key: {
      label: "Secret API 密钥",
      placeholder: "tr_dev_...",
      description:
        "用于 Authorization Bearer 请求头的 Trigger.dev Secret API 密钥。在 Trigger.dev 项目仪表板的 API 密钥部分查找或创建：https://trigger.dev/docs/apikeys。",
    },
  },
};
