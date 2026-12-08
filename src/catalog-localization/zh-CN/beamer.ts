import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Beamer",
  description: "产品更新公告与客户通知动态管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "BEAMER_API_KEY",
      description:
        "Beamer API 密钥，随 Beamer-Api-Key 请求头发送。登录后在设置 > API 中查找或管理：https://app.getbeamer.com/settings。",
    },
  },
};
