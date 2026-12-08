import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PhantomBuster",
  description: "用于数据采集与外联的云端自动化代理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "phantombuster_api_key",
      description:
        "PhantomBuster API 密钥，通过 X-Phantombuster-Key 头发送。从官方工作区设置页面创建或查看：https://phantombuster.com/workspace-settings。",
    },
  },
};
