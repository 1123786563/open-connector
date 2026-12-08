import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Riveter",
  description: "AI 网页研究、数据提取与补全",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "RIVETER_API_KEY",
      description:
        "Riveter API 密钥，用于 Authorization Bearer 请求头。从 Riveter API 设置页面创建或管理 API 密钥：https://app.riveterhq.com/settings/api。",
    },
  },
};
