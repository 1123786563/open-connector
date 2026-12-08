import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Fly.io",
  description: "云应用部署与虚拟机生命周期管理",
  auth: {
    api_key: {
      label: "Fly API 令牌",
      placeholder: "Fly API 令牌",
      description:
        "Fly.io API 令牌，作为 Bearer 令牌发送到 Machines API。使用 flyctl 生成令牌，如官方 Machines API 指南所述：https://fly.io/docs/machines/api/working-with-machines-api/",
    },
  },
};
