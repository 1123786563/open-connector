import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "楽楽精算",
  description: "企业费用报销与会计分录数据交换",
  auth: {
    api_key: {
      label: "API 令牌",
      description:
        "须开通付费 API 联动选项。以 admin 登录，在「管理 > システム設定 > その他 > APIトークン」生成令牌并确认。指南：https://success-navi.rakurakucloud.jp/seisan/manual/detail/1236。连接时保存凭证，首次 API 调用时由楽楽精算验证。IP 限制须允许 Connector 服务器；暂不支持客户端证书认证。",
    },
  },
};
