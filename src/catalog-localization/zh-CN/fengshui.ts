import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Feng Shui API",
  description: "中国传统风水、命卦与配对计算",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "fsk_…",
      description:
        "前往 https://fengshui-api.com/account 免费领取 API 密钥，无需注册。显示后请妥善保存，丢失的密钥无法找回。每个密钥目前每小时可请求 1,000 次。",
    },
  },
};
