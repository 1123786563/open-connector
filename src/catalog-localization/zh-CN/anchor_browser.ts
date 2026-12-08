import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Anchor Browser",
  description: "面向网页自动化的远程浏览器会话",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "anchor_api_key",
      description:
        "Anchor Browser API 密钥，通过 anchor-api-key 头发送。在 Anchor 项目设置中创建或管理 API 密钥：https://app.anchorbrowser.io/",
    },
  },
};
