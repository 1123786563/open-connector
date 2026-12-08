import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "IPQualityScore",
  description: "IP、联系信息与网址的欺诈风险检查",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "IPQUALITYSCORE_API_KEY",
      description:
        "嵌入欺诈检测 API 请求 URL 中的 IPQualityScore API 密钥。可从 IPQS 用户控制台创建或查看 API 密钥：https://www.ipqualityscore.com/user/settings。",
    },
  },
};
