import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Nightfall AI",
  description: "敏感数据检测、脱敏与安全告警",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "NF-...",
      description:
        "在 https://app.nightfall.ai/developer-platform 的 Developer APIs → Overview → Create key 创建密钥。创建时复制保存，之后无法再次查看。连接仅检查密钥非空，首次 API 调用验证访问权限。",
    },
  },
};
