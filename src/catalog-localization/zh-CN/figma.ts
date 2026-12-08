import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Figma",
  description: "协作界面设计、组件与设计讨论",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "figd_...",
      description:
        "通过 X-Figma-Token 头发送的 Figma 个人访问令牌。从 Figma 账户设置中创建或管理令牌：https://www.figma.com/developers/api#access-tokens",
    },
  },
};
