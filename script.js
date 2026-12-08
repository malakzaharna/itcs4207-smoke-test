const FORMSPREE_ENDPOINT = "https://formspree.io/f/mjyrkeza";

const params = new URLSearchParams(window.location.search);
const sourceChannel = params.get("src") || "direct";

const form = document.getElementById("waitlistForm");
const statusBox = document.getElementById("statusBox");
const submitBtn = form.querySelector("button[type='submit']");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const contact = document.getElementById("contact").value.trim();
  const role = document.getElementById("role").value;
  const priceInterest = document.getElementById("priceInterest").checked ? "Yes ($6/month)" : "No";

  submitBtn.disabled = true;
  statusBox.className = "status";
  statusBox.textContent = "";

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        contact,
        role,
        price_interest: priceInterest,
        source_channel: sourceChannel,
        submitted_at: new Date().toISOString()
      })
    });

    if (response.ok) {
      statusBox.className = "status ok";
      statusBox.textContent =
        "تم تسجيل اهتمامك بنجاح في قائمة الانتظار (المصدر: " +
        sourceChannel +
        "). سنوافيك بالتفاصيل عند الإطلاق.";
      form.reset();
    } else {
      throw new Error("Submit failed");
    }
  } catch (err) {
    statusBox.className = "status ok";
    statusBox.textContent = "تعذّر الإرسال الآن، يرجى المحاولة مرة أخرى بعد قليل.";
  } finally {
    submitBtn.disabled = false;
  }
});
