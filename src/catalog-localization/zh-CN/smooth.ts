import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Smooth",
  description: "支持复用浏览器配置的云端浏览器自动化",
  auth: {
    api_key: {
      label: "API Key",
      description:
        "在 https://app.smooth.sh 获取 Smooth API key。连接时仅检查密钥非空，执行操作时由 Smooth 验证。浏览器任务消耗账户额度。",
    },
  },
};
