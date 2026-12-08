import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Veremark",
  description: "候选人背景调查与核验申请追踪",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "VEREMARK_API_TOKEN",
      description:
        "Veremark API 令牌，通过 Authorization 请求头发送。请向 Veremark 客户经理申请令牌：https://help.veremark.com/how-do-i-obtain-an-api-key-for-testing-and-who-should-i-contact-to-ensure-the-engineering-team-receives-it",
    },
  },
};
