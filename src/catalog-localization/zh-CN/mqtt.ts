import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "MQTT",
  description: "面向应用与设备的发布订阅消息通信",
  auth: {
    custom_credential: {
      fields: {
        websocketUrl: {
          label: "WebSocket URL",
          description: "完整的公共 ws:// 或 wss:// MQTT-over-WebSocket 端点，包括其路径。",
        },
        username: {
          label: "用户名",
          description: "可选的 MQTT CONNECT 用户名。",
        },
        clientId: {
          label: "Client ID",
          placeholder: "GID_example@@@device-1",
          description:
            "Optional fixed MQTT Client ID. When omitted, each action uses a random Client ID. Alibaba Cloud device credentials require GroupID@@@DeviceID.",
        },
        password: {
          label: "密码",
          description: "可选的 MQTT CONNECT 密码。设置此项时请配置用户名。",
        },
        protocolVersion: {
          label: "协议版本",
          description: "MQTT 协议版本：默认为 3.1.1，或 5.0。",
        },
        aliyunInstanceId: {
          label: "Alibaba Cloud Instance ID",
          placeholder: "mqtt-xxxxxxxx",
          description:
            "Alibaba Cloud ApsaraMQ instance ID for unique-certificate-per-device authentication. Configure it with a Client ID, then either save both device access key fields or pass them to each action.",
        },
        aliyunDeviceAccessKeyId: {
          label: "Alibaba Cloud Device AccessKey ID",
          placeholder: "device-access-key-id",
          description:
            "Optional Alibaba Cloud device AccessKey ID. Leave both device key fields empty to provide them with each action.",
        },
        aliyunDeviceAccessKeySecret: {
          label: "Alibaba Cloud Device AccessKey Secret",
          placeholder: "device-access-key-secret",
          description: "Optional Alibaba Cloud device AccessKey secret used to sign the Client ID.",
        },
      },
    },
  },
};
