import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Fiber AI",
  description: "销售与招聘中的企业、联系人搜索及资料补全",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk_live_...",
      description:
        "Fiber AI API 密钥，用于验证请求。请从 Fiber AI API 设置页面创建或复制密钥：https://fiber.ai/app/api。",
    },
  },
};
