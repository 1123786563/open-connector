import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "iLovePDF",
  description: "PDF 整理、压缩与文档格式转换",
  auth: {
    api_key: {
      label: "私钥",
      description: "用于签名 API 请求的项目私钥。可在 https://www.iloveapi.com/user/projects 获取项目公钥和私钥。",
    },
  },
};
