import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Bark",
  description: "支持链接、声音与分组的推送通知服务",
  auth: {
    api_key: {
      label: "设备密钥",
      placeholder: "设备密钥或 https://api.day.app/{device_key}",
      description:
        "Bark 设备密钥，用作推送请求的 device_key 字段。打开 Bark iOS 应用，复制教程中显示的推送 URL，然后粘贴密钥或完整 URL：https://bark.day.app/#/tutorial。",
    },
  },
};
