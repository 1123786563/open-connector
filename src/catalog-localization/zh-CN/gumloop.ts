import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Gumloop",
  description: "AI 工作流自动化与可复用流程执行",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "GUMLOOP_API_KEY",
      description:
        "Gumloop API 密钥，作为 Bearer 令牌发送。从 Gumloop 凭据页面生成：https://www.gumloop.com/settings/profile/credentials。",
    },
  },
};
