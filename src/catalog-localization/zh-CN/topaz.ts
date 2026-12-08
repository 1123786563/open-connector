import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Topaz",
  description: "AI 图片与视频放大、增强及补帧",
  auth: {
    api_key: {
      label: "API 密钥",
      description:
        "在 https://account.topazlabs.com/manage-api 创建 API 密钥。连接时检查 API 积分余额，增强任务会消耗 API 积分。",
    },
  },
};
