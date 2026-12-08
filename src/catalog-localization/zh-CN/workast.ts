import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Workast",
  description: "通过协作工作空间协调团队任务",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "WORKAST_API_TOKEN",
      description:
        "随 Authorization: Bearer 头发送的 Workast API 令牌。在 Workast Web 应用的“偏好设置 > API”中生成：https://workast.freshdesk.com/support/solutions/articles/61000302705-how-to-generate-an-api-token。",
    },
  },
};
