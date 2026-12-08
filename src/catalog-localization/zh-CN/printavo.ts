import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Printavo",
  description: "印刷店报价、账单与生产任务管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "PRINTAVO_API_TOKEN",
      description:
        "随 token 请求头发送的 Printavo API 令牌。可在“我的账户 > API 令牌”中生成或查看：https://support.printavo.com/hc/en-us/articles/46719343322651-API-Documentation",
    },
  },
};
