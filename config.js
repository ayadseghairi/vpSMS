// Edit this file to publish: contact number, download links, price.
window.SITE_CONFIG = {
  productName: "vpSMS",
  // International format without "+" or spaces, e.g. "213550123456"
  whatsapp: "213778582688",
  trialDays: 14,
  // Shown on download.html. For a new version: create the release on GitHub, then change version, date, base and
  // files here (size in bytes, sha256 from SHA256SUMS.txt). No files = visitors are pointed to WhatsApp.
  downloads: {
    version: "2.0.0",
    date: "2027-01-01",
    base: "https://github.com/ayadseghairi/vpSMS/releases/download/v2.0.0/",
    files: {
      windows: { name: "vpsms-setup-2.0.0-windows-x86.exe", size: 29994889,
        sha256: "c1ada8b1b33a056f464d26325c47a0223225cab9b3c78a11110472a90a1505f3" },
      windows64: { name: "vpsms-setup-2.0.0-windows-x64.exe", size: 29144821,
        sha256: "43569721d3970f2186362c8fd177a9c6966ce1bd36461d41f72159d665c7dfe3" },
      linux: { name: "vpsms-2.0.0-linux-x64.tar.gz", size: 32427943,
        sha256: "adc5414c6f31b03c9ed63eab68ac7fa5a867e3dfabb6c302d00f57d2eb509705" }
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
