import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Viral Loops",
  description: "用于受众增长的推荐活动与候补名单",
  auth: {
    api_key: {
      label: "私密 API Token",
      description:
        "在 https://app.viral-loops.com 的活动向导 Installation 步骤复制 secret API token。获取说明：https://documentation.viral-loops.com/en/articles/8930538-universal-template-installation-instructions。每个连接对应一个活动，请使用私密 token，不要使用公开的 campaign ID。",
    },
  },
};
