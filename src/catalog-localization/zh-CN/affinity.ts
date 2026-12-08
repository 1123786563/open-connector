import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Affinity",
  description: "人脉关系分析与交易进展管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "affinity_api_key",
      description:
        "Affinity API 密钥，用于 Authorization Bearer 头。在设置 -> 管理应用 -> API 密钥中创建，如官方身份验证指南所述：https://developer.affinity.co/llms-full.txt 和权限文章：https://support.affinity.co/hc/en-us/articles/360015976732-Account-Level-Permissions。",
    },
  },
};
