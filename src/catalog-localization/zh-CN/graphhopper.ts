import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "GraphHopper",
  description: "路线规划、行程矩阵与可达区域制图",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "GRAPHHOPPER_API_KEY",
      description:
        "GraphHopper API 密钥，作为 key 查询参数发送。在 GraphHopper 仪表板中创建或管理 API 密钥：https://www.graphhopper.com/dashboard/。",
    },
  },
};
