// 1. Gestion des onglets Talent / Recruteurs
const typeButtons = document.querySelectorAll('.type-btn');
const userTypeInput = document.getElementById('user-type');

typeButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Retirer la classe active de tous les boutons
        typeButtons.forEach(btn => btn.classList.remove('active'));
        typeButtons.forEach(btn => btn.classList.add('outline'));
        
        // Activer le bouton cliqué
        button.classList.add('active');
        button.classList.remove('outline');
        
        // Mettre à jour la valeur cachée pour le formulaire PHP/Back-end
        userTypeInput.value = button.textContent.trim();
    });
});

// 2. Basculement entre Connexion et Création de compte
const toggleAuthLink = document.getElementById('toggle-auth');
const authSwitchText = document.getElementById('auth-switch-text');
const authActionInput = document.getElementById('auth-action');
const confirmPasswordGroup = document.getElementById('confirm-password-group');
const forgotPasswordLink = document.getElementById('forgot-password-link');
const rememberMeGroup = document.getElementById('remember-me-group');
const submitBtn = document.getElementById('submit-btn');
const formTitle = document.querySelector('.login-card h1');

toggleAuthLink.addEventListener('click', (e) => {
    e.preventDefault(); // Empêche le lien de recharger la page
    
    if (authActionInput.value === 'connexion') {
        // PASSER EN MODE INSCRIPTION
        authActionInput.value = 'inscription';
        formTitle.textContent = 'Créez votre compte';
        submitBtn.textContent = 'S\'inscrire';
        confirmPasswordGroup.style.display = 'block'; // Affiche la confirmation du mot de passe
        confirmPasswordGroup.querySelector('input').setAttribute('required', 'true');
        
        forgotPasswordLink.style.display = 'none';   // Cache "Mot de passe oublié"
        rememberMeGroup.style.display = 'none';       // Cache "Rester connecté"
        
        authSwitchText.innerHTML = 'Déjà inscrit sur Check-CV ? <a href="#" id="toggle-auth">Se connecter</a>';
    } else {
        // REVENIR EN MODE CONNEXION
        authActionInput.value = 'connexion';
        formTitle.textContent = 'Connectez-vous';
        submitBtn.textContent = 'Connexion';
        confirmPasswordGroup.style.display = 'none';  // Cache la confirmation du mot de passe
        confirmPasswordGroup.querySelector('input').removeAttribute('required');
        
        forgotPasswordLink.style.display = 'block';
        rememberMeGroup.style.display = 'block';
        
        authSwitchText.innerHTML = 'Je n\'ai pas de compte sur Check-CV <a href="#" id="toggle-auth">En créer un !</a>';
    }
    
    // Ré-attacher l'événement sur le nouveau lien généré dynamiquement
    document.getElementById('toggle-auth').addEventListener('click', arguments.callee);
});