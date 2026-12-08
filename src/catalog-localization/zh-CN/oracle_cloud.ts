import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Oracle Cloud Infrastructure",
  description: "云计算、网络、存储与基础设施运维",
  auth: {
    custom_credential: {
      fields: {
        tenancyId: {
          label: "租户 OCID",
          placeholder: "ocid1.tenancy.oc1..example",
          description:
            "OCI API 密钥配置中的租户 OCID。参见 https://docs.oracle.com/en-us/iaas/Content/API/Concepts/apisigningkey.htm。",
        },
        userId: {
          label: "用户 OCID",
          placeholder: "ocid1.user.oc1..example",
          description: "与 API 签名密钥关联的 OCI IAM 用户 OCID。",
        },
        fingerprint: {
          label: "API 密钥指纹",
          placeholder: "12:34:56:78:90:ab:cd:ef:...",
          description: "OCI IAM 用户 API 签名密钥显示的冒号分隔指纹。",
        },
        privateKey: {
          label: "API 签名私钥",
          placeholder: "-----BEGIN PRIVATE KEY-----",
          description: "与配置的 OCI API 密钥配对的 PEM 编码 RSA 私钥。它在本地用于签署请求，绝不会发送给 Oracle。",
        },
        privateKeyPassphrase: {
          label: "私钥密码短语",
          placeholder: "可选 PEM 密码短语",
          description: "当 PEM 私钥加密时的可选密码短语。",
        },
        region: {
          label: "OCI 区域",
          placeholder: "us-ashburn-1",
          description: "用于 Compute、Networking、Monitoring、Identity 和 Instance Agent API 请求的 OCI 区域标识符。",
        },
        realm: {
          label: "OCI Realm",
          placeholder: "oc1",
          description: "可选 OCI realm 标识符，用于解析服务域。商业区域默认为 oc1。",
        },
        defaultCompartmentId: {
          label: "默认 compartment OCID",
          placeholder: "ocid1.compartment.oc1..example",
          description: "列表操作搜索的默认 compartment。对于根 compartment 中的资源，使用租户 OCID。",
        },
      },
    },
  },
};
