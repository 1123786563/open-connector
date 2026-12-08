import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Callingly",
  description: "销售线索呼叫、团队分配与坐席排班",
  auth: {
    api_key: {
      label: "Bearer 令牌",
      placeholder: "CALLINGLY_BEARER_TOKEN",
      description:
        "Callingly Bearer 令牌，用于 Authorization 请求头。在 Callingly 仪表板的“设置 > API 密钥”中创建：https://callingly.com/dashboard/settings/api_keys",
    },
  },
};
