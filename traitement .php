<?php
// 1. Démarrer le système de session pour suivre l'utilisateur
session_start();

// 2. Vérifier si les données ont bien été envoyées via le formulaire
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    
    // Récupération des données du formulaire
    $action = $_POST['action'];       // 'connexion' ou 'inscription'
    $user_type = $_POST['user_type']; // 'Talent' ou 'Recruteurs'
    $email = htmlspecialchars($_POST['email']);
    $password = $_POST['password'];
// --- CAS COMPTE : INSCRIPTION ---
    if ($action === 'inscription') {
        $confirm_password = $_POST['confirm_password'];

        if ($password !== $confirm_password) {
            die("Erreur : Les mots de passe ne correspondent pas.");
        }

        $hashed_password = password_hash($password, PASSWORD_DEFAULT);
        echo "Félicitations ! Inscription réussie en tant que <strong>" . $user_type . "</strong> avec l'adresse : " . $email;
        
    } // --- CAS COMPTE : CONNEXION ---
    elseif ($action === 'connexion') { 
        // TODO: Ici, ajouter le code pour vérifier l'email et le mot de passe dans la base de données
        echo "Tentative de connexion pour le compte : " . $email;
    }
   
    // --- CAS COMPTE : CONNEXION ---
    } elseif ($action === 'connexion') { {
        // TODO: Ici, tu ajouteras le code pour vérifier l'email et le mot de passe dans la base de données
        echo "Tentative de connexion pour le compte : " . $email;
    }
}



?>
