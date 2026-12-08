import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Diffbot",
  description: "结构化网页文章提取与内容分析",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "DIFFBOT_TOKEN",
      description:
        "Diffbot API 令牌，通过 token 查询参数发送。登录后，从 https://app.diffbot.com/ 右上角账户菜单中复制。",
    },
  },
};
