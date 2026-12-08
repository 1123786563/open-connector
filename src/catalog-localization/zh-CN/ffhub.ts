import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "FFHub",
  description: "音视频文件的云端 FFmpeg 处理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ffhub_api_key",
      description:
        "通过 Authorization Bearer 头发送的 FFBub API 密钥。在 FFBub 设置 > API 密钥中创建和管理：https://ffhub.io/settings/apikeys",
    },
  },
};
