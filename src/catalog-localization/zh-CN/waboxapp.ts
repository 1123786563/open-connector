import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "waboxapp",
  description: "支持文本、图片与文件附件的 WhatsApp 通信",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "WABOXAPP_API_TOKEN",
      description:
        "用于 token 参数的 Waboxapp API 令牌。登录 waboxapp 并复制用于配置 waboxapp Chrome 扩展和 REST API 的 API 令牌：https://www.waboxapp.com/login。",
    },
  },
};
