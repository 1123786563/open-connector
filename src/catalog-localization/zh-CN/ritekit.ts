import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "RiteKit",
  description: "社交媒体话题标签推荐、趋势与表现分析",
  auth: {
    api_key: {
      label: "客户端 ID",
      placeholder: "RITEKIT_CLIENT_ID",
      description:
        "RiteKit 客户端 ID，作为 client_id 查询参数发送。在官方 RiteKit API 控制台创建或查看：https://ritekit.com/developer/dashboard/",
    },
  },
};
