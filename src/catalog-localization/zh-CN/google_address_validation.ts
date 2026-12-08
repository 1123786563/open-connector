import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Google Address Validation",
  description: "邮寄地址验证、规范化与地理编码",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "GOOGLE_MAPS_API_KEY",
      description:
        "用于 Address Validation API 的 Google Maps Platform API 密钥。在 Google Cloud Console 中创建或管理：https://developers.google.com/maps/documentation/address-validation/use-address-validation-api",
    },
  },
};
