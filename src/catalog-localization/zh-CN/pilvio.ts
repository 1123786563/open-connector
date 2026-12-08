import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Pilvio",
  description: "云虚拟机与基础设施账户管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "PILVIO_API_TOKEN",
      description:
        "Pilvio API 令牌，在 apikey 请求头中发送。可在 Pilvio 用户界面中注册或管理 API 令牌：https://app.pilvio.com/",
    },
  },
};
