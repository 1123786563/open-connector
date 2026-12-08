import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Arcmira",
  description: "视频片段搜索与带时间戳的字幕转录",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "arc_sk_...",
      description:
        "在 Arcmira 控制台创建 API 密钥。搜索和转录读取会消耗额度。Premium 请求可能启动付费任务，需要稍后再次查询。",
    },
  },
};
