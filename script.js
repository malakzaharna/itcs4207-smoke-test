const params = new URLSearchParams(window.location.search);
const sourceChannel = params.get("src") || "direct";

const form = document.getElementById("waitlistForm");
const statusBox = document.getElementById("statusBox");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const contact = document.getElementById("contact").value.trim();
  const role = document.getElementById("role").value;
  const priceInterest = document.getElementById("priceInterest").checked;

  const entries = JSON.parse(localStorage.getItem("smoke_test_signups") || "[]");
  entries.push({
    contact,
    role,
    priceInterest,
    sourceChannel,
    timestamp: new Date().toISOString()
  });

  localStorage.setItem("smoke_test_signups", JSON.stringify(entries));

  statusBox.className = "status ok";
  statusBox.textContent =
    "تم تسجيل اهتمامك بنجاح في قائمة الانتظار (المصدر: " +
    sourceChannel +
    "). سنوافيك بالتفاصيل عند الإطلاق.";

  form.reset();
});