const form = document.getElementById("product-form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const token = localStorage.getItem("token");

  if (!token) {
    alert("⚠️ Please log in before adding a product.");
    return;
  }

  const formData = new FormData(form);
  console.log("Submitting product with token:", token);

  try {
    const response = await fetch("http://localhost:3002/addProduct", {
      method: "POST",
      mode: "cors", // ✅ ensure CORS is used
      headers: {
        "Authorization": `Bearer ${token}`,
        "Accept": "application/json", // ✅ optional but good
      },
      body: formData
    });

    // Handle server response
    if (!response.ok) {
      const errorText = await response.text();
      console.error("❌ Server error:", errorText);
      throw new Error(errorText || `HTTP ${response.status}`);
    }

    const result = await response.json();
    console.log("✅ Server response:", result);

    alert("🎉 Product submitted successfully!");
    window.location.href = "../../everything/index.html";

  } catch (err) {
    console.error("🚫 Error submitting product:", err);
    alert("Something went wrong: " + err.message);
  }
});
