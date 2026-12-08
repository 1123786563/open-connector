import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Airbrake",
  description: "应用错误监控、分组与诊断信息管理",
  auth: {
    api_key: {
      label: "用户 API 密钥",
      placeholder: "AIRBRAKE_USER_API_KEY",
      description:
        "Airbrake 用户 API 密钥，作为 key 查询参数发送。Airbrake 文档说明了用于访问项目数据的用户 API 密钥：https://docs.airbrake.io/docs/devops-tools/api/#authentication",
    },
  },
};
