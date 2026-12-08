import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Orimon",
  description: "AI 客户聊天机器人与对话辅助",
  auth: {
    api_key: {
      label: "开发者 API 密钥",
      placeholder: "ORIMON_API_KEY",
      description:
        "Orimon 开发者 API 密钥，通过 authorization 请求头发送。在 Orimon 控制台的 Profile 页面生成或管理：https://orimon.gitbook.io/docs/developer-api/getting-started-with-apis#how-to-generate-your-developer-api-key",
    },
  },
};
