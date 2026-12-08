import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Hybrid Analysis",
  description: "恶意软件沙箱报告与文件威胁情报",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "HYBRID_ANALYSIS_API_KEY",
      description:
        "Hybrid Analysis API 密钥，通过 api-key 头发送。在 Hybrid Analysis 个人资料中创建或查看：https://www.hybrid-analysis.com/profile?tab=api-key",
    },
  },
};
