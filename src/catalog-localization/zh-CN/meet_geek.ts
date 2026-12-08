import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MeetGeek",
  description: "AI 会议转录、摘要与会话分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "MEETGEEK_API_KEY",
      description:
        "MeetGeek API 密钥，作为 Bearer 令牌发送。登录 https://app.meetgeek.ai/integrations 后，从“公共 API”卡片生成密钥。",
    },
  },
};
