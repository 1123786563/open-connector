import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SpyFu",
  description: "竞争对手 SEO 与付费搜索关键词研究",
  auth: {
    api_key: {
      label: "密钥",
      placeholder: "SPYFU_SECRET_KEY",
      description:
        "作为 api_key 查询参数传递的 SpyFu 密钥。从 账户设置 > API 使用情况 中复制：https://www.spyfu.com/account/api",
    },
  },
};
