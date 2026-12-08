import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Recruiterflow",
  description: "招聘流程管理与候选人关系追踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "RECRUITERFLOW_API_KEY",
      description:
        "Recruiterflow API 密钥，随 RF-Api-Key 请求头发送。通过应用内聊天或 help@recruiterflow.com 向 Recruiterflow 支持申请工作区 API 密钥；官方 API 设置文章见 https://help.recruiterflow.com/en/articles/3671870-build-a-custom-careers-page-with-the-recruiterflow-api。",
    },
  },
};
