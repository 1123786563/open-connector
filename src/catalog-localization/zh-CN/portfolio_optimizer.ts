import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Portfolio Optimizer",
  description: "根据资产风险与市值数据计算投资组合配置权重",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PORTFOLIO_OPTIMIZER_API_KEY",
      description:
        "按 https://docs.portfoliooptimizer.io/#overview--api-key 的说明支持服务以获取 API 密钥。请求通过 X-API-Key 发送密钥，连接时会执行一次小型等权计算。",
    },
  },
};
