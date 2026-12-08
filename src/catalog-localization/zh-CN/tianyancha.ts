import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "天眼查",
  description: "中国企业工商、股权与经营风险情报",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "TIANYANCHA_API_TOKEN",
      description:
        "天眼查 API 令牌，通过 Authorization 请求头发送。可在数据中心 > 我的 API 中获取：https://open.tianyancha.com/",
    },
  },
};
