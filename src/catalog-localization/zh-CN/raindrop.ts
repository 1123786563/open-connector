import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Raindrop.io",
  description: "通过集合、标签与搜索整理网页书签",
  auth: {
    api_key: {
      label: "测试令牌",
      placeholder: "RAINDROP_TEST_TOKEN",
      description:
        "Raindrop.io 测试令牌，作为 Bearer 认证发送。在 https://app.raindrop.io/settings/integrations 创建集成并复制其测试令牌。",
    },
  },
};
