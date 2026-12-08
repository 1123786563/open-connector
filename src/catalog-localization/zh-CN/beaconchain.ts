import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Beaconcha.in",
  description: "以太坊验证者状态、余额与质押奖励数据",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "beaconchain_api_key",
      description:
        "通过 Authorization Bearer 请求头发送的 Beaconcha.in API 密钥。请在 Beaconcha.in 用户门户中获取或管理：https://beaconcha.in/user/api-key-management",
    },
  },
};
