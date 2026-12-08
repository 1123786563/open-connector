import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "BlazeMeter Service Virtualization",
  description: "用于应用测试的服务依赖模拟",
  auth: {
    api_key: {
      label: "API Secret",
      placeholder: "BLAZEMETER_API_SECRET",
      description:
        "用作 Basic Auth 密码的 BlazeMeter API Secret。请在 BlazeMeter API 密钥设置页面创建或复制凭据：https://a.blazemeter.com/app/#/settings/api-keys。",
    },
  },
};
