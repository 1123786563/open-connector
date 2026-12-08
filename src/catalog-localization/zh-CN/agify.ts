import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Agify",
  description: "按姓名估计年龄，支持单个及批量查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "AGIFY_API_KEY",
      description: "在 https://agify.io/login 登录账户后台获取 API 密钥。连接验证会查询一个姓名，消耗一单位额度。",
    },
  },
};
