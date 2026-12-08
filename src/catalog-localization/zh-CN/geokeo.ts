import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Geokeo",
  description: "地址地理编码与基于坐标的位置查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "GEOKEO_API_KEY",
      description:
        "Geokeo API 密钥，作为 api 查询参数发送。登录 https://geokeo.com/login.php，然后打开“仪表盘 -> API”复制密钥。",
    },
  },
};
