import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mux",
  description: "视频处理、托管与流媒体基础设施",
  auth: {
    api_key: {
      label: "令牌 Secret",
      placeholder: "MUX_TOKEN_SECRET",
      description:
        "用作 HTTP Basic Auth 密码的 Mux 访问令牌 Secret。在“设置”>“访问令牌”下创建令牌：https://dashboard.mux.com/settings/access-tokens",
    },
  },
};
