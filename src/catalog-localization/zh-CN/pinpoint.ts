import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Pinpoint",
  description: "招聘流程、候选人档案与申请跟踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PINPOINT_API_KEY",
      description:
        "Pinpoint API 密钥，随 X-API-KEY 请求头发送。在“设置”->“API 与 Webhooks”->“API 密钥”中创建或查看密钥：https://developers.pinpointhq.com/docs/authentication。",
    },
  },
};
