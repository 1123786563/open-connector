import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SmugMug",
  description: "通过图库与相册托管和整理照片",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "smugmug_api_key",
      description:
        "SmugMug API 密钥，用于通过 APIKey 查询参数进行公共 API 访问。在此处申请：https://api.smugmug.com/api/developer/apply",
    },
  },
};
