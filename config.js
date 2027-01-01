// Edit this file to publish: contact number, download links, price.
window.SITE_CONFIG = {
  productName: "vpSMS",
  // International format without "+" or spaces, e.g. "213550123456"
  whatsapp: "213778582688",
  trialDays: 14,
  // Shown on download.html. For a new version: create the release on GitHub, then change version, date, base and
  // files here (size in bytes, sha256 from SHA256SUMS.txt). No files = visitors are pointed to WhatsApp.
  downloads: {
    version: "2.1.0",
    date: "2027-01-01",
    base: "https://github.com/ayadseghairi/vpSMS/releases/download/v2.1.0/",
    files: {
      windows: { name: "vpsms-setup-2.1.0-windows-x86.exe", size: 30012215,
        sha256: "04a32b510057afbe77757a6cd19706a10d59766d3e3fa41845031ae3b55af6ac" },
      windows64: { name: "vpsms-setup-2.1.0-windows-x64.exe", size: 29160141,
        sha256: "f2bb1759b4648fc8e4fe06a9c2a1db75786492cf8eba52ea21eb7e2b9762e82e" },
      linux: { name: "vpsms-2.1.0-linux-x64.tar.gz", size: 32460560,
        sha256: "61ef0c196f790e407e5bd21ab94f2078edefd0b47d3bd6f4d2ad1d0d4ec61c51" }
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
