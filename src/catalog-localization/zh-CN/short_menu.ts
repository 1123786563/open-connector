import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Short Menu",
  description: "支持自定义域名与标签的短链接创建",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SHORT_MENU_API_KEY",
      description:
        "Short Menu API 密钥，随 x-api-key 请求头发送。请在官方 API 密钥设置页面创建：https://app.shortmenu.com/settings/api-keys",
    },
  },
};
