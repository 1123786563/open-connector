import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Keenable",
  description: "网页搜索、页面获取与指令式数据提取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "keen_...",
      description:
        "在 https://app.keenable.ai/console 创建 Keenable API 密钥，通过 X-API-Key 发送。连接时会执行一次小型搜索，可能消耗搜索额度。",
    },
  },
};
