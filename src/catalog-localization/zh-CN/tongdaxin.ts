import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "通达信",
  description: "证券市场行情与金融研究数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "粘贴你的通达信 API 密钥",
      description:
        "作为 Bearer 凭据发送给通达信 MCP 的 API 密钥。请在 https://vip.tdx.com.cn/site/app/pc-mall/main.html#/aiKey 创建具有通达信数据服务权限的 Key；获取说明见 https://help.tdx.com.cn/tdxclaw/docs/markdown/tdxclaw-api-key-data.html。",
    },
  },
};
