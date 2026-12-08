import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TimelinesAI",
  description: "共享 WhatsApp 会话与团队消息管理",
  auth: {
    api_key: {
      label: "公共 API 令牌",
      placeholder: "TIMELINESAI_API_TOKEN",
      description:
        "TimelinesAI 公共 API 令牌，作为 Bearer 凭据发送。登录 https://app.timelines.ai/ 并打开集成 → 公共 API 以复制令牌。",
    },
  },
};
