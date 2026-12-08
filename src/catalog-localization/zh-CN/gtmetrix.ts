import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "GTmetrix",
  description: "网站性能测试与页面速度报告",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "gtmetrix_api_key",
      description: "GTmetrix API 密钥，用于 HTTP 基本认证。请在 https://gtmetrix.com/api/ 查看或重新生成。",
    },
  },
};
