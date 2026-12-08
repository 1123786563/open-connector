import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Diffy",
  description: "网站视觉回归测试与截图对比",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DIFFY_API_KEY",
      description:
        "Diffy API 密钥，用于换取 API Bearer 令牌。从官方 Diffy 密钥页面生成：https://app.diffy.website/#/keys。",
    },
  },
};
