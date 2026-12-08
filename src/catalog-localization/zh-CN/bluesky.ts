import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Bluesky",
  description: "提供帖子、用户资料与时间线的去中心化社交网络",
  auth: {
    api_key: {
      label: "应用密码",
      placeholder: "xxxx-xxxx-xxxx-xxxx",
      description:
        "用于创建 AT Protocol 会话的 Bluesky 应用密码。请在 Bluesky 设置 > 隐私与安全 > 应用密码中创建应用密码：https://bsky.app/settings/app-passwords",
    },
  },
};
