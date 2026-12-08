import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "EdgeOne Makers",
  description: "网站项目托管、构建与预览部署",
  auth: {
    api_key: {
      label: "Makers API Token",
      placeholder: "输入 EdgeOne Makers API Token",
      description:
        "用于管理项目与部署的 EdgeOne Makers 账户级 API Token。请在 Makers 控制台创建并设置有效期：https://console.cloud.tencent.com/edgeone/pages/token",
    },
  },
};
