import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Taggun",
  description: "收据发票数据提取与票据验证",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TAGGUN_API_KEY",
      description:
        "Taggun API 密钥随 apikey 标头发送。注册 Taggun 账户并通过电子邮件接收密钥：https://www.taggun.io/register。",
    },
  },
};
