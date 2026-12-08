import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "东方财富妙想",
  description: "金融 AI 研究与市场信息工具",
  auth: {
    api_key: {
      label: "Skills API 密钥",
      description:
        "在 https://marketing.dfcfs.com/views/finskillshub/ 获取妙想 Skills API 密钥（MX_APIKEY），不要使用独立 MCP 服务的 EM_API_KEY。连接时仅检查密钥非空，首次执行才由东方财富验证。",
    },
  },
};
