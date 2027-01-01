// Edit this file to publish: contact number, download links, price.
window.SITE_CONFIG = {
  productName: "vpSMS",
  // International format without "+" or spaces, e.g. "213550123456"
  whatsapp: "213778582688",
  trialDays: 14,
  // Shown on download.html. For a new version: create the release on GitHub, then change version, date, base and
  // files here (size in bytes, sha256 from SHA256SUMS.txt). No files = visitors are pointed to WhatsApp.
  downloads: {
    version: "2.1.1",
    date: "2027-01-01",
    base: "https://github.com/ayadseghairi/vpSMS/releases/download/v2.1.1/",
    files: {
      windows: { name: "vpsms-setup-2.1.1-windows-x86.exe", size: 30015926,
        sha256: "e9bb775903da390e43ad464925eba15f6be315d131823f65a12b3ed15349fb5e" },
      windows64: { name: "vpsms-setup-2.1.1-windows-x64.exe", size: 29159865,
        sha256: "7e0e1b3b559526985a85398d5d51396f9c19703b028d25ca8b737edcd2a72337" },
      linux: { name: "vpsms-2.1.1-linux-x64.tar.gz", size: 32464277,
        sha256: "24c94103d07c7598bbe57a1c117f4ef18e3ec0ec3c3f7fa5be0052163c041418" }
    }
  },
  // Subscription: price per month (DA), discount from 12 months (%), durations offered (months).
  // Keep in step with the license server (VPSMS_LS_MONTH_PRICE, VPSMS_LS_YEAR_DISCOUNT).
  pricing: {
    month: 3300,
    discount: 10,
    durations: [1, 2, 3, 12]
  }
};
