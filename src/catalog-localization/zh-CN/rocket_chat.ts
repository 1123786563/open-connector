import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Rocket.Chat",
  description: "通过共享频道与聊天室开展团队通信",
  auth: {
    custom_credential: {
      fields: {
        baseUrl: {
          label: "工作区 URL",
          placeholder: "https://chat.example.com",
          description: "用作 REST API 主机的 Rocket.Chat 工作区 URL。请使用托管工作区的 HTTPS URL。",
        },
        userId: {
          label: "用户 ID",
          placeholder: "rbAXPnMktTFbNpwtJ",
          description:
            "通过 X-User-Id 请求头发送的 Rocket.Chat 用户 ID。可通过认证 token 或从个人资料/API 登录响应中获取。",
        },
        authToken: {
          label: "认证 Token",
          placeholder: "RScctEHSmLGZGywf...",
          description:
            "Rocket.Chat 认证令牌，随 X-Auth-Token 请求头发送。在 Rocket.Chat 用户偏好中生成个人访问令牌，或从登录 API 获取：https://developer.rocket.chat/apidocs/login-with-username-and-password。",
        },
      },
    },
  },
};
