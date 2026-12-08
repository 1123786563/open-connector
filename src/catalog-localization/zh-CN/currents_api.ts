import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Currents API",
  description: "可搜索新闻文章与分类资讯数据流",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CURRENTS_API_KEY",
      description:
        "Currents API 密钥，随 Authorization 请求头发送。登录 Currents 仪表盘查看或生成：https://currentsapi.services/en/login/。",
    },
  },
};
