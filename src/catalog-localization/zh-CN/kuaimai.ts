import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "快麦 ERP",
  description: "管理订单、库存与履约的电商 ERP",
  auth: {
    custom_credential: {
      fields: {
        appKey: {
          label: "APP Key",
          placeholder: "粘贴你的快麦 APP Key",
          description:
            "快麦开放平台审核通过后签发的应用标识。请通过快麦销售或实施申请：https://open.kuaimai.com/applyApp/",
        },
        appSecret: {
          label: "APP Secret",
          placeholder: "粘贴你的快麦 APP Secret",
          description:
            "与 APP Key 配对并在本地用于签名 API 请求的密钥。审核通过后，快麦会发送到商家联系人邮箱：https://open.kuaimai.com/docs/api/API%E5%AF%B9%E6%8E%A5%E8%AF%B4%E6%98%8E/%E6%8E%A5%E5%85%A5%E6%8C%87%E5%8D%97/",
        },
        accessToken: {
          label: "Access Token",
          placeholder: "粘贴你的快麦 access token",
          description:
            "API 权限审核通过后提供的开放平台会话令牌，每次请求会作为 session 参数发送：https://open.kuaimai.com/docs/api/API%E5%AF%B9%E6%8E%A5%E8%AF%B4%E6%98%8E/%E6%8E%A5%E5%85%A5%E6%8C%87%E5%8D%97/",
        },
        refreshToken: {
          label: "Refresh Token",
          placeholder: "粘贴你的快麦 refresh token",
          description:
            "API 权限审核通过后提供、用于在 30 天期限前延长开放平台会话的令牌：https://open.kuaimai.com/docs/api/API%E6%96%87%E6%A1%A3/%E5%9F%BA%E7%A1%80/%E5%88%B7%E6%96%B0%E4%BC%9A%E8%AF%9D%E5%BF%85%E6%8E%A5/",
        },
      },
    },
  },
};
