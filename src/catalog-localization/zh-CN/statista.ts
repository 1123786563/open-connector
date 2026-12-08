import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Statista",
  description: "统计数据、图表与市场研究洞察",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "STATISTA_API_KEY",
      description:
        "Statista API 密钥随 x-api-key 标头发送。通过 Statista API 密钥页面请求或获取访问权限：https://docs.platform.statista.ai/start/request-api-key。",
    },
  },
};
