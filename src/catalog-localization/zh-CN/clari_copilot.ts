import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Clari Copilot",
  description: "销售通话转写、会话分析与辅导反馈",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CLARI_COPILOT_API_KEY",
      description:
        "Clari Copilot API 密钥，随 X-Api-Key 标头发送。可在工作区设置 > 集成 > Clari Copilot API 下找到：https://api-doc.copilot.clari.com/",
    },
  },
};
