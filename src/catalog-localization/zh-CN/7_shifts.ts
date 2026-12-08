import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "7shifts",
  description: "餐饮员工排班与团队日常运营管理",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "7SHIFTS_ACCESS_TOKEN",
      description:
        "7shifts 长期访问令牌，通过 Authorization: Bearer 请求头发送。可在公司设置 > 开发者工具中创建或查看访问令牌，详见 7shifts 认证文档：https://developers.7shifts.com/reference/authentication。",
    },
  },
};
