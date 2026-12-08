import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Render",
  description: "应用与服务的云端托管及部署",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "render_api_key",
      description:
        "Render API 密钥，用于 Authorization Bearer 请求头。在 Render 仪表板的账户设置中创建和管理：https://render.com/docs/api。",
    },
  },
};
