import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Cronfree",
  description: "周期性 Webhook 请求与 HTTP 定时任务",
  auth: {
    api_key: {
      label: "许可证密钥",
      placeholder: "CRONFREE_LICENSE_KEY",
      description:
        "用于管理 webhook 计划的 Cronfree 许可证密钥。请在 https://cronfree.com 登录或注册，然后复制控制台中显示的 License Key。",
    },
  },
};
