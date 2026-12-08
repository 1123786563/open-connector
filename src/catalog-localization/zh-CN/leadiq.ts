import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "LeadIQ",
  description: "销售潜客发现与联系人数据补全",
  auth: {
    api_key: {
      label: "Base64 编码的 Secret API 密钥",
      placeholder: "your_secret_base64_api_key",
      description:
        "LeadIQ Secret Base64 API 密钥，直接放在 HTTP Basic Authorization 请求头中发送。从 LeadIQ 的“设置 > API”复制：https://leadiqhelp.zendesk.com/hc/en-us/articles/29375289152795-LeadIQ-Public-API-Guide。",
    },
  },
};
