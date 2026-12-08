import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "智堡",
  description: "金融研究、企业报告与业绩电话会信息",
  auth: {
    api_key: {
      label: "API Key",
      placeholder: "Your Wisburg API key",
      description:
        "Wisburg API key sent as a Bearer token. Create and manage keys using the official guide at https://open-docs.wisburg.com/docs/getting-started/first-call.",
    },
  },
};
