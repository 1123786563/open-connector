import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "17TRACK",
  description: "汇集多家承运商的包裹追踪与配送状态",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "17TRACK_API_KEY",
      description:
        "17TRACK API 密钥，通过 17token 请求头发送。可在 17TRACK API 设置中获取或更改密钥：https://api.17track.net/admin/settings",
    },
  },
};
