import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Better Proposals",
  description: "商业提案、文档阅读、签署与付款跟踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "better_proposals_api_key",
      description:
        "Better Proposals API 密钥，通过 Bptoken 请求头发送。请在启用 API 访问后在 Better Proposals 中找到您的密钥：https://betterproposals.io/resources/api/。",
    },
  },
};
