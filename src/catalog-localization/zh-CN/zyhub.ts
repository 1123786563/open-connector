import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "新浪财经智研平台",
  description: "证券市场行情与财经新闻资讯",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ZYHUB_API_KEY",
      description:
        "通过 X-Auth-Token 请求头发送的新浪财经智研平台 API 密钥。登录后在“我的服务”创建：https://zyhub.finance.sina.cn/myservice/api-key",
    },
  },
};
