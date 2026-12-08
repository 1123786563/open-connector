import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Breathe",
  description: "员工名录与人力资源行政管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "breathe_api_key",
      description:
        "Breathe API 密钥，通过 X-API-KEY 请求头发送。在 Breathe 的 Configure > Settings > API setup 中找到，登录后也可在 /account/api_setup 获取。",
    },
  },
};
