import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Manus",
  description: "支持进度与后续指令管理的 AI 任务执行",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MANUS_API_KEY",
      description:
        "Manus API 密钥，通过 x-manus-api-key 请求头发送。在 Manus API 集成设置中创建并复制密钥：https://manus.im/app?show_settings=integrations&app_name=api",
    },
  },
};
