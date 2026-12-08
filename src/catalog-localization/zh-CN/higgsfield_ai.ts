import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Higgsfield AI",
  description: "AI 图像创作与图生视频生成",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "HIGGSFIELD_API_KEY",
      description:
        "用于 Authorization: Key 请求头的 Higgsfield API 密钥。可在 Higgsfield Cloud 控制台创建 API 凭据：https://cloud.higgsfield.ai。",
    },
  },
};
