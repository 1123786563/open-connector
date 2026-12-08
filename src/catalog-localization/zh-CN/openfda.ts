import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "openFDA",
  description: "公开药品记录与卫生监管数据集",
  auth: {
    api_key: {
      label: "openFDA API 密钥",
      placeholder: "OPENFDA_API_KEY",
      description:
        "可选的 openFDA API 密钥，作为 api_key 查询参数传递，以提高每日请求限制。您可以从官方认证页面获取免费密钥：https://open.fda.gov/apis/authentication/",
    },
  },
};
