import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Prerender",
  description: "通过网页预渲染与缓存改善搜索可见性",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "PRERENDER_API_TOKEN",
      description:
        "Prerender API 令牌，在 Prerender REST API 请求中作为 `prerenderToken` 发送。可从 Prerender 仪表盘的账户设置中复制：https://dashboard.prerender.io/",
    },
  },
};
