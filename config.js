const CONFIG = {
  appName: "Adobe Stock Contributor Help Hub",
  shortName: "Stock Help Hub",
  version: "1.0.0",
  siteUrl: "https://smartwalletsl.github.io/adobe-stock-help-hub/",
  repoUrl: "https://github.com/smartwalletsl/adobe-stock-help-hub",
  releaseTag: "v1.0.0",
  mobileAppDownloadUrl: "https://github.com/smartwalletsl/adobe-stock-help-hub/releases/download/v1.0.0/Stock.Help.Hub.apk",
  apkSha256: "968ed822ef51e6a17d0de3bd33123c6668118e940a455d68a02ea626c9107b24",
  autoUpdateEnabled: true
};

if (typeof window !== "undefined") {
  window.APP_CONFIG = CONFIG;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = CONFIG;
}
