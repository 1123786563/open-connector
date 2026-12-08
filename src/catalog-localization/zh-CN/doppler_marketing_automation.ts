import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Doppler Marketing Automation",
  description: "邮件营销自动化与订阅者名单管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DOPPLER_MARKETING_API_KEY",
      description:
        "Doppler Email Marketing API 密钥，随 Authorization 头发送。可在 控制面板 > 高级偏好 > Doppler API 中找到：https://help.fromdoppler.com/en/where-do-i-find-my-api-key/。",
    },
  },
};
