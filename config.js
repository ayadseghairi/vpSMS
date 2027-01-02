// Edit this file to publish: contact number, download links, price.
window.SITE_CONFIG = {
  productName: "vpSMS",
  // International format without "+" or spaces, e.g. "213550123456"
  whatsapp: "213778582688",
  trialDays: 14,
  // Shown on download.html. For a new version: create the release on GitHub, then change version, date, base and
  // files here (size in bytes, sha256 from SHA256SUMS.txt). No files = visitors are pointed to WhatsApp.
  downloads: {
    version: "2.2.0",
    date: "2027-01-02",
    base: "https://github.com/ayadseghairi/vpSMS/releases/download/v2.2.0/",
    files: {
      windows: { name: "vpsms-setup-2.2.0-windows-x86.exe", size: 30097362,
        sha256: "2329181ba888cae546ed0dc806e0ed2ab1814d27d55dd6f4d9b2aca223ff1de7" },
      windows64: { name: "vpsms-setup-2.2.0-windows-x64.exe", size: 29238836,
        sha256: "3001edf5acf34b32f117e1e204d16deeb0e596253718a2909d1140aaa2b52f39" },
      linux: { name: "vpsms-2.2.0-linux-x64.tar.gz", size: 32621227,
        sha256: "89801df0fa9446c32e4ac51fb9514358709aa48908cca2468d7699f2974f70a4" }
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
