import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ListingGood",
  description: "电商商品详情文案生成与评估",
  auth: {
    api_key: {
      label: "API Key",
      description:
        "登录 https://listinggood.com/developers 获取账户 API key。连接时仅检查非空，执行需鉴权的操作时由 ListingGood 校验有效性。生成任务消耗账户额度。",
    },
  },
};
