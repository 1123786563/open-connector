import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "The Dog API",
  description: "犬类图片搜索与品种资料查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "THE_DOG_API_KEY",
      description:
        "The Dog API 密钥，随 x-api-key 请求头发送。创建账户并从 The Dog API 控制台复制密钥：https://thedogapi.com/signup。",
    },
  },
};
