import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Beebole",
  description: "员工工时跟踪与项目工作报告",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "BEEBOLE_API_KEY",
      description:
        "Beebole API 密钥，随 apikey 请求头发送。在 Beebole 中，点击左侧边栏底部的首字母按钮，然后打开 API 密钥以复制或重置：https://beebole.com/help/api/introduction",
    },
  },
};
