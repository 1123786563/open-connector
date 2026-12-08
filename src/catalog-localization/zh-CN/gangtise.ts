import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Gangtise 投研",
  description: "证券研究、市场行情与财务数据分析",
  auth: {
    api_key: {
      label: "访问密钥",
      placeholder: "GANGTISE_ACCESS_KEY",
      description:
        "Gangtise Access Key，与 Secret Key 配合使用以访问 OpenAPI。创建账户并在 我的账户 > 账户列表 中获取这两个值：https://open-platform.gangtise.com/。",
    },
  },
};
