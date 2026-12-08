import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "LoyJoy",
  description: "对话式 AI 流程与知识驱动客户互动",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "LOYJOY_ACCESS_TOKEN",
      description:
        "租户范围的 LoyJoy 访问令牌，作为 Bearer 认证发送。在 LoyJoy Manager 的“租户设置 → API”下创建令牌：https://cloud.loyjoy.com/。",
    },
  },
};
