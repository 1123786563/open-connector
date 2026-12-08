import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Zenserp",
  description: "本地化搜索引擎结果与新闻搜索数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ZENSERP_API_KEY",
      description:
        "Zenserp API 密钥，通过 apikey 请求头发送。登录后在 Zenserp 文档门户中创建或查看：https://app.zenserp.com/documentation。",
    },
  },
};
