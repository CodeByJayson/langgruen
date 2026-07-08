document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("cookie-modal");
  const consent = localStorage.getItem("cookieConsent");

  if (!consent) {
    modal.style.display = "flex";
    blockMap();
  } else if (consent === "accepted") {
    showMap();
  } else {
    blockMap();
  }

  document.getElementById("accept-cookies").onclick = () => {
    localStorage.setItem("cookieConsent", "accepted");
    modal.style.display = "none";
    showMap();
  };

  document.getElementById("decline-cookies").onclick = () => {
    localStorage.setItem("cookieConsent", "declined");
    modal.style.display = "none";
    blockMap();
  };
});

function blockMap() {
  const iframe = document.querySelector(".map-container iframe");
  if (iframe) iframe.style.display = "none";
}

function showMap() {
  const iframe = document.querySelector(".map-container iframe");
  if (iframe) iframe.style.display = "block";
}