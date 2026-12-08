import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "BuiltWith",
  description: "网站技术栈分析与域名信息研究",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "BUILTWITH_API_KEY",
      description:
        "通过 KEY 查询参数发送的 BuiltWith API 密钥。注册或登录以查看您的 API 密钥：https://api.builtwith.com/domain-api",
    },
  },
};
