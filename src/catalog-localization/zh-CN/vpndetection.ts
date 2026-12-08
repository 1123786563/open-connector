import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "VPNDetection",
  description: "检查 IP 地址的 VPN、Tor 和代理活动",
  auth: {
    api_key: {
      label: "API 密钥",
      description:
        "无需账户即可开始，也可在 https://app.vpndetection.io 的 API > Keys 创建密钥并连接。 返回字段取决于密钥和套餐，缺少标志不表示分类为否。 连接时执行一次 IP 查询。",
    },
  },
};
