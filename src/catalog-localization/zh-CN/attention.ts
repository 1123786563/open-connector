import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Attention",
  description: "销售通话转写、会话分析与商机洞察",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ATTENTION_API_KEY",
      description:
        "Attention API 密钥，以 Bearer token 形式发送。管理员可以从 Attention API 密钥设置页面创建和管理密钥：https://app.attention.tech。",
    },
  },
};
