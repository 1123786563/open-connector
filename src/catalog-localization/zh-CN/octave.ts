import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Octave",
  description: "AI 销售研究与企业定制通话准备",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "octave_api_key",
      description:
        "随 api_key 头发送的 Octave 工作区 API 密钥。可在 Octave 的“设置 > API 密钥”中创建或查看：https://app.octavehq.com。",
    },
  },
};
