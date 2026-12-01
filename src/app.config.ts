export default () => ({
  telegram: {
    gatewayUrl: process.env.TELEGRAM_GATEWAY_URL,
    cfAccessClientId: process.env.TELEGRAM_CF_ACCESS_CLIENT_ID,
    cfAccessClientSecret: process.env.TELEGRAM_CF_ACCESS_CLIENT_SECRET,
  },
});
