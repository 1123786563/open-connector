import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PostGrid Verify",
  description: "美国与加拿大地址验证及标准化",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "POSTGRID_API_KEY",
      description:
        "随 x-api-key 请求头发送的 PostGrid Verify API 密钥。可在 PostGrid 仪表板创建或复制：https://dashboard.postgrid.com/",
    },
  },
};
