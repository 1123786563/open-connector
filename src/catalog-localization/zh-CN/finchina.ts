import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "财汇金融与风险数据",
  description: "金融指标、企业信息与企业风险研究",
  auth: {
    api_key: {
      label: "API Key",
      placeholder: "ak_...",
      description:
        "在 https://mcp.finchina.com/intro 注册或登录并获取财汇 API Key。查询消耗财汇积分，部分高级数据需完成账号认证；密钥通过 x-api-key 请求头发送。",
    },
  },
};
