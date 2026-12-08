import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "DynaPictures",
  description: "基于可编辑设计模板自动生成图片",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DYNAPICTURES_API_KEY",
      description:
        "DynaPictures API 密钥，作为 Authorization Bearer 令牌发送。登录后从账户页面或模板 API 控制台复制；新用户可在 https://dynapictures.com/b/p/register 注册。",
    },
  },
};
