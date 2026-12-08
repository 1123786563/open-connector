import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Contentstack Content Delivery",
  description: "已发布内容、素材与结构化内容交付",
  auth: {
    api_key: {
      label: "堆栈 API 密钥",
      placeholder: "CONTENTSTACK_STACK_API_KEY",
      description:
        "Contentstack 堆栈 API 密钥，通过 api_key 请求头发送。可在堆栈的“设置 > 令牌 > 交付令牌”中找到，与交付令牌一起使用：https://www.contentstack.com/docs/developers/create-tokens/about-delivery-tokens",
    },
  },
};
