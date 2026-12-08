import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Daily",
  description: "实时视频会议室与参与者访问控制",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DAILY_API_KEY",
      description:
        "Daily API 密钥，随 Authorization Bearer 请求头发送。域所有者可在 Daily 仪表盘的开发者部分查看或重新生成：https://dashboard.daily.co/。",
    },
  },
};
