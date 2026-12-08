import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Roboflow",
  description: "计算机视觉模型托管与视觉推理工作流",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ROBOFLOW_API_KEY",
      description:
        "Roboflow API 密钥，作为 api_key 查询参数发送。从 Roboflow 设置的 API 密钥下获取：https://app.roboflow.com/settings/api。",
    },
  },
};
