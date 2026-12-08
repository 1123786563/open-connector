import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "得到大脑",
  description: "笔记记录与可检索的知识整理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "gk_live_xxxxx",
      description:
        "Getnote API 密钥，随 Authorization 请求头发送。请在官方开放平台创建应用以获取：https://www.biji.com/openapi",
    },
  },
};
