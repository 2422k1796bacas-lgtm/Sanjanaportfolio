document.addEventListener("DOMContentLoaded", () => {

  // Current year in footer

  document.getElementById("year").textContent = new Date().getFullYear();

  // Mobile menu toggle

  const menuBtn = document.getElementById("menuBtn");

  const nav = document.getElementById("nav");

  menuBtn.addEventListener("click", () => {

    nav.style.display = nav.style.display === "flex" ? "none" : "flex";

  });

  // Download CV

  const downloadBtn = document.getElementById("downloadCV");

  downloadBtn.addEventListener("click", () => {

    const cvText = `Sanjana — Web Developer\n\nSkills:\n- HTML\n- CSS\n- JavaScript\n\nContact: sanjana@example.com`;

    const blob = new Blob([cvText], { type: "text/plain" });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;

    a.download = "Sanjana_CV.txt";

    document.body.appendChild(a);

    a.click();

    a.remove();

    URL.revokeObjectURL(url);

  });

  // Contact form validation

  const contactForm = document.getElementById("contactForm");

  document.getElementById("sendBtn").addEventListener("click", () => {

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {

      alert("Please fill all fields.");

      return;

    }

    alert(`Thanks ${name}, your message has been sent! (demo)`);

    contactForm.reset();

  });

});