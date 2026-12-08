import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Coolify",
  description: "自托管应用部署与基础设施管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "1|coolify-api-token",
      description:
        "Coolify API 令牌，以 Bearer 凭证发送。内置 Action 需要同时具备 read 和 deploy 权限，或使用 root；仅在需要未脱敏值时添加 read:sensitive，仅在对应 proxy 操作需要时添加 write。请在当前团队的“Keys & Tokens > API Tokens”中创建：https://coolify.io/docs/core/security/credentials/api-tokens。",
    },
  },
};
