import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CommPeak",
  description: "企业短信发送、发送者与投递状态跟踪",
  auth: {
    api_key: {
      label: "TextPeak API 密钥",
      placeholder: "COMMPEAK_TEXTPEAK_API_KEY",
      description:
        "CommPeak TextPeak API 密钥，作为原始 Authorization 请求头值发送。在 TextPeak 的“设置 > API 密钥”中创建或查看 API 密钥：https://docs.commpeak.com/docs/api-keys",
    },
  },
};
