import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Komos",
  description: "运行已保存的自动化任务，查看状态、输出与执行日志",
  auth: {
    api_key: {
      label: "组织 API 密钥",
      placeholder: "sk_live_...",
      description:
        "在 Komos Settings → API & Webhooks 中创建组织 API 密钥。设置指南：https://docs.komos.ai/api-webhooks。密钥通过 Bearer 鉴权发送。",
    },
  },
};
