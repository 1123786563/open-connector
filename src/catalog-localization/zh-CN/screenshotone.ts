import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ScreenshotOne",
  description: "支持设备预设的网页与 HTML 截图",
  auth: {
    api_key: {
      label: "访问密钥",
      placeholder: "access_key_xxx",
      description: "ScreenshotOne 访问密钥用于验证 API 请求。从 https://dash.screenshotone.com/access 获取。",
    },
  },
};
