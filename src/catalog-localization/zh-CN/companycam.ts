import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CompanyCam",
  description: "建筑项目资料与施工现场记录管理",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "COMPANYCAM_ACCESS_TOKEN",
      description:
        "CompanyCam 访问令牌，用于 Authorization: Bearer 头。可在 CompanyCam 应用中生成或查看访问令牌：https://app.companycam.com/access_tokens。",
    },
  },
};
