// Remplacez l'URL Formspree dans index.html (attribut action du <form>)
// par l'URL réelle obtenue après création d'un compte sur https://formspree.io

const form = document.getElementById("registration-form");
const message = document.getElementById("form-message");
const submitBtn = document.getElementById("submit-btn");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Envoi en cours...";
  message.textContent = "";
  message.className = "form-message";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });

    if (response.ok) {
      message.textContent = "Merci, votre inscription a bien été enregistrée !";
      message.classList.add("success");
      form.reset();
    } else {
      throw new Error("Erreur lors de l'envoi");
    }
  } catch (err) {
    message.textContent = "Une erreur est survenue. Merci de réessayer ou de nous contacter directement.";
    message.classList.add("error");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "S'inscrire";
  }
});
