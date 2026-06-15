(function () {
  var currentScript = document.currentScript;
  if (!currentScript) return;
  if (navigator.doNotTrack === "1" || window.doNotTrack === "1") return;
  var token = currentScript.getAttribute("data-token");
  var src = currentScript.getAttribute("data-src");
  if (!token || !src) return;
  var script = document.createElement("script");
  script.defer = true;
  script.src = src;
  script.setAttribute("data-cf-beacon", JSON.stringify({ token: token }));
  document.head.appendChild(script);
})();
