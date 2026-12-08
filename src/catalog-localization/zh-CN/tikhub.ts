import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TikHub",
  description: "社交媒体与内容平台数据获取",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "tikhub_api_token",
      description:
        "TikHub API 令牌，随 Authorization: Bearer 请求头发送。在 TikHub API 密钥控制台创建：https://user.tikhub.io/dashboard/api。连接验证和五个用户操作选择 /api/v1/tikhub/user/。对于 invoke_endpoint，请添加 discover_endpoints 返回的功能端点路径范围。发现过程不会将令牌发送到文档服务。除非有意使用广泛的 TikHub 令牌，否则避免选择 All。",
    },
  },
};
