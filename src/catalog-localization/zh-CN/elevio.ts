import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Elevio",
  description: "帮助中心文章与可搜索客户支持内容",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ELEVIO_API_KEY",
      description:
        "Elevio REST API 密钥，通过 x-api-key 请求头发送。可在 Elevio 控制台的 API 密钥页面创建或查看：https://app.elev.io/apikeys。",
    },
  },
};
