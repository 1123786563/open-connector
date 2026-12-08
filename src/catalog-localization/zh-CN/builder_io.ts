import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Builder.io",
  description: "基于结构化模型的可视化内容管理与发布",
  auth: {
    api_key: {
      label: "私有 API 密钥",
      placeholder: "BUILDER_IO_PRIVATE_KEY",
      description:
        "用于 Write API 请求的 Authorization Bearer 请求头的 Builder.io 私有 API 密钥。请在您的 Builder.io 组织设置中查找私有和公共密钥：https://builder.io/account/organization。",
    },
  },
};
