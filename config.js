// Edit this file to publish: contact number, download links, price.
window.SITE_CONFIG = {
  productName: "vpSMS",
  // International format without "+" or spaces, e.g. "213550123456"
  whatsapp: "213778582688",
  trialDays: 14,
  downloads: {
    // files of the release https://github.com/ayadseghairi/vpSMS/releases (x86 runs on every Windows, 32 and 64-bit)
    windows: "https://github.com/ayadseghairi/vpSMS/releases/download/v2.0.0/vpsms-setup-2.0.0-windows-x86.exe",
    linux: "https://github.com/ayadseghairi/vpSMS/releases/download/v2.0.0/vpsms-2.0.0-linux-x64.tar.gz"
  },
  // Subscription: price per month (DA), discount from 12 months (%), durations offered (months).
  // Keep in step with the license server (VPSMS_LS_MONTH_PRICE, VPSMS_LS_YEAR_DISCOUNT).
  pricing: {
    month: 3300,
    discount: 10,
    durations: [1, 2, 3, 12]
  }
};
