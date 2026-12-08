import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Riddle Quiz Maker",
  description: "互动测验创建、内容整理与发布",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "RIDDLE_API_KEY",
      description:
        "Riddle API 密钥，以 Bearer token 发送。在 Riddle Creator 中创建或复制密钥：https://www.riddle.com/creator/account/access-token。",
    },
  },
};
