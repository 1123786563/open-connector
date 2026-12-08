import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Kenjo",
  description: "人力资源、组织结构与工作场所管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "KENJO_API_KEY",
      description:
        "向 Kenjo 客户成功团队申请开通 API，然后由管理员在 Settings > Integrations > API 中生成密钥：https://kenjo.readme.io/reference/generate-the-api-key。",
    },
  },
};
