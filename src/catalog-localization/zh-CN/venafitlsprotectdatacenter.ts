import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Venafi TLS Protect Datacenter",
  description: "数据中心 TLS 证书管理与策略执行",
  auth: {
    custom_credential: {
      fields: {
        domain: {
          label: "域名",
          placeholder: "https://tpp.example.com",
          description: "TLS Protect Datacenter 实例的 HTTPS 源。",
        },
        clientId: {
          label: "客户端 ID",
          placeholder: "websdk",
          description:
            "在 TLS Protect Datacenter 的“API > 集成”下创建的客户端 ID：https://docs.venafi.com/Docs/current/TopNav/Content/SDK/WebSDK/t-SDK-UsingOpenAPI.php",
        },
        username: {
          label: "用户名",
          placeholder: "API 用户名",
          description: "获授权用于 API 集成的 TLS Protect Datacenter 用户名。",
        },
        password: {
          label: "密码",
          placeholder: "密码",
          description: "TLS Protect Datacenter API 用户名对应的密码。",
        },
      },
    },
  },
};
