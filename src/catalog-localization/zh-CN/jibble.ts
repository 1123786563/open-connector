import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Jibble",
  description: "员工工时跟踪、考勤与工作地点管理",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "JIBBLE_PERSONAL_ACCESS_TOKEN",
      description:
        "随 Authorization Bearer 请求头发送的 Jibble 个人访问令牌。可在“组织设置 > API 密钥”下生成：https://www.jibble.io/help/using-jibbles-api-for-your-custom-needs。",
    },
  },
};
