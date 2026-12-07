// DRCS Raipur Office - Configuration
window.DRCS_CONFIG = {
  OFFICE_NAME_HI: "कार्यालय उप पंजीयक, सहकारी संस्थाएं, जिला रायपुर (छ.ग.)",
  OFFICE_NAME_EN: "DRCS Raipur Office",
  SEASON_TITLE: "खरीफ विपणन वर्ष 2026-27 | धान उपार्जन एवं स्टैक जानकारी पोर्टल",
  GOOGLE_SHEET_ID: "1A1mIGcFw_xMolI8e2WyCAwYQxodbEqhUi0jX7TFWx1s",
  // Google Apps Script Web App URL यहाँ पेस्ट करें (Deploy -> Web App -> Anyone):
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbwlR_AB4EJZZNBem3-dreOzUud4x6DlM0ogfXsgq-Syk2y4laqb6n2KdWKTqqJ-LFs/exec",
  BAGS_PER_COMPLETE_STACK: 2500
};

window.getAppsScriptUrl = function () {
  const saved = localStorage.getItem("drcs_raipur_apps_script_url");
  return (saved && saved.trim()) || window.DRCS_CONFIG.APPS_SCRIPT_URL || "";
};

window.setAppsScriptUrl = function (url) {
  localStorage.setItem("drcs_raipur_apps_script_url", (url || "").trim());
};
