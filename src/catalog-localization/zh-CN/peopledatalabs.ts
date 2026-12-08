import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "People Data Labs",
  description: "用于资料补全的人员与企业数据集",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PDL_API_KEY",
      description:
        "People Data Labs API 密钥，用于 X-Api-Key 请求头。可在 People Data Labs API 控制台创建和管理 API 密钥：https://dashboard.peopledatalabs.com。",
    },
  },
};
