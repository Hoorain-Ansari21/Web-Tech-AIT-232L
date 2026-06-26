// Wait until the whole page has loaded before doing anything
document.addEventListener("DOMContentLoaded", () => {
  // Print a confirmation message in the browser console
  console.log("VS Code Engine and Live Preview successfully linked.");

  // Find the paragraph with id "msg" and change its text
  document.getElementById("msg").innerText = "STATUS: ONLINE - Live Preview Active";
});