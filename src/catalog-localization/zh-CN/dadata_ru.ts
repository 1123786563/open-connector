import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "DaData.ru",
  description: "俄罗斯地址与企业数据补全和标准化",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DADATA_API_KEY",
      description:
        "DaData API 密钥，用于 Authorization 请求头，前缀为 Token。可在 DaData 个人资料中创建或查看：https://dadata.ru/profile/#info。",
    },
  },
};
