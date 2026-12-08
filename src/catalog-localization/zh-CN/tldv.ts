import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "tl;dv",
  description: "会议录制、转录与 AI 会议纪要",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TLDV_API_KEY",
      description:
        "tl;dv API 密钥，随 x-api-key 请求头发送。从 tl;dv API 密钥页面生成：https://tldv.io/app/settings/personal-settings/api-keys。",
    },
  },
};
