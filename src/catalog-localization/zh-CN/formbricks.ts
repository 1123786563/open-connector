import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Formbricks",
  description: "体验问卷与客户反馈收集",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "FORMBRICKS_API_KEY",
      description:
        "随 x-api-key 头发送的 Formbricks 管理 API 密钥。请按照此处描述的官方 Formbricks 设置流程生成或管理：https://formbricks.com/docs/api-reference/generate-key",
    },
  },
};
