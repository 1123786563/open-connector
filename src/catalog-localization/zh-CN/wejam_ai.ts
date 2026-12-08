import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Jam",
  description: "AI 销售辅导、角色模拟训练与通话评分",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "JAM_API_KEY",
      description:
        "随 X-API-KEY 头发送的 Jam 组织 API 密钥。组织所有者可从 Jam API 密钥页面创建 API 密钥：https://auth.wejam.ai/org/api_keys/。",
    },
  },
};
