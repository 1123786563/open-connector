import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Latchshot",
  description: "网页截图与 PDF 渲染服务",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ls_live_...",
      description:
        "Latchshot API 密钥，作为 Bearer 令牌发送。从 https://latchshot.fly.dev/?intent=openconnector#trial 获取免费的 Plan 密钥。",
    },
  },
};
