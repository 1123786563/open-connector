import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Simla.com",
  description: "面向电商订单与销售的客户关系管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "simla_api_key",
      description:
        "Simla API 密钥随 X-API-KEY 请求标头发送。在 API 访问密钥下的集成部分创建或查看密钥：https://docs.simla.com/Users/Integration/APIEditing。",
    },
  },
};
