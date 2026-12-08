import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Microsoft Teams 机器人",
  description: "以 Microsoft Teams 机器人身份发送消息和处理会话；用户的团队和聊天请使用 Microsoft Teams。",
  auth: {
    custom_credential: {
      fields: {
        appId: {
          label: "应用（客户端）ID",
          description: "Azure Bot 对应的 Microsoft Entra 应用 ID，可在 Azure 门户的应用注册概览中找到。",
        },
        clientSecret: {
          label: "客户端密钥",
          description: "在应用注册的“证书和密码”中创建客户端密钥，复制密钥值，而非密钥 ID。",
        },
        tenantId: {
          label: "租户 ID",
          description:
            "用于获取令牌的租户。单租户机器人使用自己的目录 ID；多租户机器人在公共云使用 botframework.com，在 GCC High 和 DoD 使用 MicrosoftServices.onmicrosoft.us。",
        },
        serviceUrl: {
          label: "默认服务地址",
          placeholder: "https://smba.trafficmanager.net/teams/",
          description:
            "当操作未指定 serviceUrl 时使用的可选 Bot Connector 地址，仅接受 Microsoft Teams 公共云及政府云主机。连接 GCC High 或 DoD 机器人时需填写此地址，以便使用政府云验证令牌。",
        },
      },
    },
  },
};
