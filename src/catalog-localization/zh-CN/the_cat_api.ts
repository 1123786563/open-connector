import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "The Cat API",
  description: "猫咪图片搜索与品种资料查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "THE_CAT_API_KEY",
      description:
        "The Cat API 密钥，随 x-api-key 请求头发送。创建账户并从 The Cat API 控制台复制密钥：https://thecatapi.com/signup。",
    },
  },
};
