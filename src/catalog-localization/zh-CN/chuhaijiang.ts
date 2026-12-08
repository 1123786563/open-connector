import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "出海匠",
  description: "跨境商品研究、达人资料与销售情报",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "sk_live_xxxxxxxxxxxxxxxx",
      description:
        "出海匠 API 密钥，用于访问其 Open API。登录后在 https://www.chuhaijiang.com/open-platform 创建或查看密钥。",
    },
  },
};
