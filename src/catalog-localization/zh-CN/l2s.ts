import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "L2S",
  description: "网址缩短与分享链接管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "l2s_api_key",
      description:
        "用于 Authorization Bearer 头的 L2S API 密钥。可从 L2S 集成页面创建或管理：https://app.l2s.is/integrations。",
    },
  },
};
