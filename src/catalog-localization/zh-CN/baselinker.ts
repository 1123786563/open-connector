import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "BaseLinker",
  description: "电商订单、商品库存与仓库管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "BASELINKER_API_TOKEN",
      description:
        "BaseLinker API 令牌，随 X-BLToken 请求头发送。在 BaseLinker 的 Account & other > My account > API 中生成：https://api.baselinker.com/。",
    },
  },
};
