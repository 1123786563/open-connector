import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "BigML",
  description: "结构化数据的机器学习建模与预测",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_BIGML_API_KEY",
      description:
        "作为 api_key 查询参数发送的 BigML API 密钥。请从您的 BigML API 密钥设置中复制：https://bigml.com/account/apikey",
    },
  },
};
