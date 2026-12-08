import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Common Ninja",
  description: "可嵌入网站的组件与可视化控件管理",
  auth: {
    api_key: {
      label: "账户 API 密钥",
      placeholder: "YOUR_ACCOUNT_API_KEY",
      description:
        "从 https://www.commoninja.com/account 复制 Account Level API Key，用于管理自己账户的 Common Ninja 组件和项目。",
    },
  },
};
