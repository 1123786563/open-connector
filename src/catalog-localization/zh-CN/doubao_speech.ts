import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "豆包语音",
  description: "语音合成与录音语音识别服务",
  auth: {
    api_key: {
      label: "豆包语音 APP Key",
      placeholder: "豆包语音新版控制台 APP Key",
      description: "从豆包语音新版控制台获取，仅通过 X-Api-Key 请求头发送；火山方舟 API Key 不适用。",
    },
  },
};
