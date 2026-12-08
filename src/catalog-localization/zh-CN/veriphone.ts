import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Veriphone",
  description: "电话号码验证与运营商及地区信息查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "VERIPHONE_API_KEY",
      description:
        "随 Authorization Bearer 头发送的 Veriphone API 密钥。通过 https://veriphone.io/docs 注册并从控制面板管理你的密钥。",
    },
  },
};
