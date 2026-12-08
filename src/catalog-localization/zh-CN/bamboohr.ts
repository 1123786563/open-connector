import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "BambooHR",
  description: "员工信息与人力资源工作流程管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "BAMBOOHR_API_KEY",
      description:
        "BambooHR API 密钥，用作 Basic Auth 用户名，密码为 x。可在 BambooHR 用户菜单的 API Keys 下生成：https://documentation.bamboohr.com/docs/getting-started。",
    },
  },
};
