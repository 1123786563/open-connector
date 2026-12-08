import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Geckoboard",
  description: "基于共享数据集的业务指标看板",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "GECKOBOARD_API_KEY",
      description:
        "Geckoboard API 密钥，用作 HTTP Basic 用户名。可在 Geckoboard 账户详情中的 API Key 下找到：https://developer.geckoboard.com/#find-your-api-key",
    },
  },
};
