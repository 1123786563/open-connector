import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Marketstack",
  description: "股票市场基础资料与历史价格",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "marketstack_api_key",
      description:
        "Marketstack V2 API 密钥，通过 access_key 查询参数发送。在 https://marketstack.com/dashboard 中查找或重置。",
    },
  },
};
