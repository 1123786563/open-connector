import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "华宇元典法律数据",
  description: "法律法规检索与附来源条文研究",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YUANDIAN_API_KEY",
      description:
        "元典开放平台 API 密钥，通过 X-API-Key 请求头发送。从你的元典开放平台账号获取密钥，然后参考 https://open.chineselaw.com/mcp-config 的 API/MCP 文档确认凭证格式。连接验证会调用低成本的企搜接口并消耗 1 个元典积分。",
    },
  },
};
