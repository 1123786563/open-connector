import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Flagsmith",
  description: "功能开关与用户专属配置评估",
  auth: {
    api_key: {
      label: "环境密钥",
      placeholder: "flagsmith_environment_key",
      description:
        "Flagsmith 环境密钥，随 X-Environment-Key 请求头发送给 Flags API。请从 Flagsmith 环境设置中复制：https://docs.flagsmith.com/sdk-api/flagsmith-api。",
    },
  },
};
