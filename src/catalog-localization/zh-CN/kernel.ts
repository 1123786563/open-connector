import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Kernel",
  description: "云浏览器会话与浏览器自动化基础设施",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "KERNEL_API_KEY",
      description:
        "以 Bearer 令牌形式发送的 Kernel API 密钥。可从 Kernel API 密钥页面创建、查看和轮换密钥：https://kernel.sh/docs/info/api-keys。",
    },
  },
};
