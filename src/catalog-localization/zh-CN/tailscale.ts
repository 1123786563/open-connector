import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Tailscale",
  description: "用于设备安全互联的私有网络",
  auth: {
    custom_credential: {
      fields: {
        clientId: {
          label: "OAuth 客户端 ID",
          placeholder: "TS_API_CLIENT_ID",
          description: "在 Tailscale 管理控制台的“信任凭据”页面创建的 OAuth 客户端 ID。",
        },
        clientSecret: {
          label: "OAuth 客户端密钥",
          placeholder: "TS_API_CLIENT_SECRET",
          description: "与客户端 ID 配对的 OAuth 客户端密钥。Tailscale 仅在创建 OAuth 客户端时显示此密钥。",
        },
        tailnet: {
          label: "Tailnet ID",
          placeholder: "-",
          description:
            "可选的 tailnet ID，用于 Tailscale API 路径。留空则使用 Tailscale 的“-”简写来表示 OAuth 客户端的 tailnet。",
        },
      },
    },
  },
};
