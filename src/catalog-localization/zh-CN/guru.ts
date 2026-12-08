import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Guru",
  description: "团队知识卡片与经过核验的信息共享",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "GURU_API_TOKEN",
      description:
        "Guru API 令牌，用作 Basic Auth 密码。可从 Guru 的 API 设置中创建或查看 API 令牌：https://developer.getguru.com/reference/authentication",
    },
  },
};
