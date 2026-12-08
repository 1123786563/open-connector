import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "BunnyCDN",
  description: "通过分布式边缘缓存节点分发网站内容",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "bunny_api_key",
      description:
        "Bunny 账户 API 密钥，用于 AccessKey 请求头。可在 Bunny 控制台的 API 密钥页面创建或查看：https://docs.bunny.net/account/api-keys。",
    },
  },
};
