import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Slite",
  description: "团队协作文档与共享知识管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SLITE_API_KEY",
      description:
        "Slite API 密钥，通过 x-slite-api-key 请求头发送。在 Slite 的“设置 > API”中按照公共 API 文档生成：https://developers.slite.com/docs/getting-started",
    },
  },
};
