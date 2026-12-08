import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Web of Science Expanded",
  description: "支持详细记录与引用关系的学术文献研究",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WEB_OF_SCIENCE_EXPANDED_API_KEY",
      description:
        "Web of Science API 密钥，需具有付费的 Expanded API 订阅，通过 X-ApiKey 请求头发送。在官方 Clarivate 开发者门户注册应用并申请 Expanded 访问权限：https://developer.clarivate.com/apis/wos",
    },
  },
};
