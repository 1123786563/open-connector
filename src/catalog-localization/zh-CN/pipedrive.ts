import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Pipedrive",
  description: "可视化销售管道、商机与联系人管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "pipedrive_api_token",
      description:
        "Pipedrive API 令牌，用于 x-api-token 请求头。可在设置 > 个人偏好 > API 中找到：https://pipedrive.readme.io/docs/how-to-find-the-api-token",
    },
  },
};
