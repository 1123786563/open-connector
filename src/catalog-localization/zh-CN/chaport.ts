import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Chaport",
  description: "客户消息沟通、访客资料与聊天记录",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "CHAPORT_ACCESS_TOKEN",
      description:
        "Chaport 访问令牌。在 https://app.chaport.com/ 的 Settings > API 页面生成或复制。REST API 需要付费套餐。",
    },
  },
};
