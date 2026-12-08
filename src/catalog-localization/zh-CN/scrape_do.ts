import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Scrape.do",
  description: "支持页面渲染与截图的网页抓取",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "SCRAPE_DO_TOKEN",
      description:
        "作为 token 查询参数传递的 Scrape.do API 令牌。登录后可在 Scrape.do 控制台创建或复制：https://dashboard.scrape.do",
    },
  },
};
