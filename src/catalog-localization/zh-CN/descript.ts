import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Descript",
  description: "支持 AI 辅助制作的音频与视频编辑",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "DESCRIPT_API_TOKEN",
      description:
        "作为 Bearer 凭据发送的个人 API 令牌。可在 Descript 设置的 API tokens 页面创建与 Drive 绑定的令牌：https://docs.descriptapi.com/#section/Getting-started/Create-an-API-token",
    },
  },
};
