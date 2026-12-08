import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Kaleido",
  description: "托管区块链环境、节点与基础设施服务",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "KALEIDO_API_KEY",
      description:
        "在 Authorization 请求头中以 Bearer 令牌形式发送的 Kaleido API 密钥。可在 Kaleido 控制台的 API 密钥区域创建或查看组织 API 密钥，文档见 https://api.kaleido.io/platform.html#tag/API-Keys。",
    },
  },
};
