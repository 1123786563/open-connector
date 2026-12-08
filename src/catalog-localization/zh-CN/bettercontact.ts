import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "BetterContact",
  description: "通过多源联系人数据补全销售线索",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "bc_...",
      description:
        "与 X-API-Key 请求头一起使用的 BetterContact API 密钥。请在 BetterContact API 请求页面查找：https://app.bettercontact.rocks/api_requests。",
    },
  },
};
