import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Surf",
  description: "金融市场与区块链研究及附来源报告",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "Surf API key",
      description:
        "在 https://agents.asksurf.ai 的 Dashboard 创建 API 密钥；此连接使用 Bearer 密钥调用 Surf Data API 与 Research API。",
    },
  },
};
