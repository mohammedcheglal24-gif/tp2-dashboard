function verifier(champ, message) {
    document.querySelector(#err-${champ.id}).textContent = message;
    champ.setAttribute("aria-invalid", message ? "true" : "false");
    return message === "";
  }
  
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  // Messages d'erreur (chaîne vide = champ valide)
  function messageEmail(valeur) {
    return regexEmail.test(valeur) ? "" : "Adresse e-mail invalide";
  }
  
  function messageMotDePasse(valeur) {
    const assezLong = valeur.length >= 8;
    const unChiffre = /\d/.test(valeur);
    return assezLong && unChiffre ? "" : "8 caractères minimum, dont un chiffre";
  }
  
  // Formulaire de connexion
  const formConnexion = document.querySelector("#connexion");
  
  if (formConnexion) {
    formConnexion.addEventListener("submit", function (e) {
      e.preventDefault();
  
      const email = document.querySelector("#email");
      const mdp = document.querySelector("#mdp");
  
      const emailOk = verifier(email, messageEmail(email.value));
      const mdpOk = verifier(mdp, mdp.value === "" ? "Mot de passe obligatoire" : "");
  
      if (emailOk && mdpOk) {
        window.location.href = "dashboard.html";
      }
    });
  }
  
  // Formulaire d'inscription
  const formInscription = document.querySelector("#inscription");
  
  if (formInscription) {
    formInscription.addEventListener("submit", function (e) {
      e.preventDefault();
  
      const nom = document.querySelector("#nom");
      const email = document.querySelector("#email");
      const mdp = document.querySelector("#mdp");
      const confirmation = document.querySelector("#confirmation");
  
      const nomOk = verifier(
        nom,
        nom.value.trim().length >= 2 ? "" : "Le nom doit contenir au moins 2 caractères"
      );
      const emailOk = verifier(email, messageEmail(email.value));
      const mdpOk = verifier(mdp, messageMotDePasse(mdp.value));
      const confirmationOk = verifier(
        confirmation,
        confirmation.value === mdp.value ? "" : "Les mots de passe ne correspondent pas"
      );
  
      if (nomOk && emailOk && mdpOk && confirmationOk) {
        window.location.href = "dashboard.html";
      }
    });
  }