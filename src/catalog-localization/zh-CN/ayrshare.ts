import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Ayrshare",
  description: "多平台社交内容发布、排期与帖子分析",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "AYRSHARE_API_KEY",
      description:
        "Ayrshare 主配置文件 API 密钥，以 Authorization: Bearer API_KEY 形式发送。在 Ayrshare 仪表盘的 API 密钥页面找到：https://app.ayrshare.com/api-key。",
    },
  },
};
