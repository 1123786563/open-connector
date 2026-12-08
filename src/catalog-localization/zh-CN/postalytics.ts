import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Postalytics",
  description: "纸质直邮营销自动化与投递追踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "POSTALYTICS_API_KEY",
      description:
        "用作 HTTP Basic 用户名的 Postalytics API 密钥。可在 Postalytics 账户的“连接”部分找到：https://docs.postalytics.com/getting-started/quick-start",
    },
  },
};
