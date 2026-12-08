import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "WebinarJam",
  description: "网络研讨会排期与参与者报名管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "WEBINARJAM_API_KEY",
      description:
        "WebinarJam API 密钥，作为 api_key 表单字段发送。从您的 WebinarJam API 自定义集成设置中查找或重新生成：https://support.webinarjam.com/support/solutions/articles/153000246357-regenerate-a-webinarjam-everwebinar-api-key",
    },
  },
};
