import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Nationalize",
  description: "基于姓名统计估计关联国家",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "NATIONALIZE_API_KEY",
      description:
        "在账户面板 https://nationalize.io/login 获取 Nationalize API 密钥（注册入口：https://nationalize.io/register）。连接时会查询一个示例姓名以验证密钥，消耗一个姓名查询额度。",
    },
  },
};
