import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Numverify",
  description: "国际电话号码验证与拨号信息",
  auth: {
    api_key: {
      label: "API 访问密钥",
      placeholder: "NUMVERIFY_ACCESS_KEY",
      description:
        "从 https://numverify.com/dashboard 获取 Numverify API 访问密钥。请求使用 HTTPS，您的套餐必须允许 HTTPS 访问。",
    },
  },
};
