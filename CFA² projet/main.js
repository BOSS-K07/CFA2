/* =================================================================
   PHASE 1: INTERACTIVITÉ DE BASE (JS Pur)
   Fichier: main.js
   ================================================================= */

// Attend que le DOM (la page) soit entièrement chargé
document.addEventListener('DOMContentLoaded', function() {

    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    // Vérifie si les éléments existent avant d'ajouter un écouteur
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            // Bascule la classe 'active' sur le bouton burger (pour l'animation en croix)
            menuToggle.classList.toggle('active');
            
            // Bascule la classe 'active' sur le menu (pour l'afficher/cacher)
            navMenu.classList.toggle('active');

            // Optionnel: Bloquer le scroll du body quand le menu est ouvert
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }

    // (Nous ajouterons le code pour les animations au scroll ici dans la phase 2)

});

/* =================================================================
   PHASE 2: ANIMATIONS AU SCROLL (JS Pur)
   Fichier: main.js (Ajouts)
   ================================================================= */

document.addEventListener('DOMContentLoaded', function() {
    
    // ... (Votre code pour le menu burger est déjà ici) ...


    /**
     * Animation d'apparition au défilement (Intersection Observer)
     * Cible les éléments avec la classe '.segment-card'
     */
    const animatedCards = document.querySelectorAll('.segment-card');

    if (animatedCards.length > 0) {
        // Options pour l'observateur
        const observerOptions = {
            root: null, // observe par rapport au viewport
            rootMargin: '0px',
            threshold: 0.1 // Déclencher quand 10% de l'élément est visible
        };

        // La fonction callback qui s'exécute
        const observerCallback = (entries, observer) => {
            entries.forEach(entry => {
                // Si l'élément devient visible
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    // On arrête d'observer cet élément une fois animé
                    observer.unobserve(entry.target);
                }
            });
        };

        // Créer l'observateur
        const observer = new IntersectionObserver(observerCallback, observerOptions);

        /* =================================================================
   PHASE 4: MISE À JOUR DES ANIMATIONS AU SCROLL (JS Pur)
   Fichier: main.js (Mise à jour)
   ================================================================= */

document.addEventListener('DOMContentLoaded', function() {
    
    // ... (Votre code pour le menu burger est ici) ...
    // ... (Votre code pour le header 'scrolled' est ici) ...


    /**
     * Animation d'apparition au défilement (Intersection Observer)
     * Cible TOUS les éléments que nous voulons animer au scroll
     */
    const animatedElements = document.querySelectorAll(
        '.segment-card, .pain-card, .solution-item, .expert-content, ' + // <-- Ajout de la virgule
        '.mission-section .solution-item, .value-card, .team-card, .contact-layout' // <-- Nouveaux éléments
    );

    if (animatedElements.length > 0) {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1 // Déclencher quand 10% de l'élément est visible
        };

        const observerCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        animatedElements.forEach(element => {
            observer.observe(element);
        });
    }



});
    }
    
    /**
     * Ajout d'une classe au header quand on scrolle
     * pour le rétrécir ou changer son fond (design poussé)
     */
    const siteHeader = document.querySelector('.site-header');

    if (siteHeader) {
        window.addEventListener('scroll', function() {
            // Si on a scrollé de plus de 50 pixels
            if (window.scrollY > 50) {
                siteHeader.classList.add('scrolled');
            } else {
                siteHeader.classList.remove('scrolled');
            }
        });
    }

});

/* =================================================================
   PHASE 5: LOGIQUE DU DIAGNOSTIC (JS Pur)
   Fichier: main.js (Ajouts)
   ================================================================= */

document.addEventListener('DOMContentLoaded', function() {
    
    // ... (Tout votre code précédent des phases 1-4) ...

    /**
     * Logique pour l'outil de Diagnostic
     */
    const diagnosticTool = document.querySelector('.diagnostic-tool');
    
    if (diagnosticTool) {
        const steps = diagnosticTool.querySelectorAll('.diagnostic-step');
        const nextBtns = diagnosticTool.querySelectorAll('[data-next]');
        const prevBtns = diagnosticTool.querySelectorAll('[data-prev]');
        const form = diagnosticTool.querySelector('.diagnostic-form');
        let currentStep = 0;
        let diagnosticData = {}; // Stocke les réponses

        // Fonction pour aller à une étape
        function goToStep(stepIndex) {
            steps[currentStep].classList.remove('active');
            steps[stepIndex].classList.add('active');
            currentStep = stepIndex;
        }

        // Écouteurs pour les boutons "Suivant"
        nextBtns.forEach(button => {
            button.addEventListener('click', (e) => {
                // Empêche l'envoi du formulaire si c'est le bouton submit
                if (e.target.type === 'submit') {
                    e.preventDefault(); 
                }

                // Enregistre les données de l'étape actuelle
                const inputs = steps[currentStep].querySelectorAll('input:checked');
                if (inputs.length > 0) {
                    diagnosticData[inputs[0].name] = inputs[0].value;
                }
                
                // Logique pour le formulaire email
                if (e.target.type === 'submit') {
                    const emailInput = diagnosticTool.querySelector('#diag-email');
                    if (emailInput.checkValidity()) {
                        diagnosticData['email'] = emailInput.value;
                        // Mettre à jour la recommandation (logique simplifiée)
                        updateRecommendation();
                    } else {
                        emailInput.reportValidity(); // Affiche erreur HTML5
                        return; // Ne pas passer à l'étape suivante
                    }
                }

                const nextStepIndex = parseInt(e.target.dataset.next);
                goToStep(nextStepIndex);
            });
        });

        // Écouteurs pour les boutons "Précédent"
        prevBtns.forEach(button => {
            button.addEventListener('click', (e) => {
                const prevStepIndex = parseInt(e.target.dataset.prev);
                goToStep(prevStepIndex);
            });
        });
        
        // Fonction qui génère le résultat
        function updateRecommendation() {
            const recommendationEl = document.getElementById('diagnostic-recommendation');
            let text = "Merci de l'intérêt que vous nous portez. ";
            
            if (diagnosticData.profil === 'independant' && diagnosticData.objectif === 'temps') {
                text = "Pour un **Indépendant** cherchant à **gagner du temps**, notre 'Pack Digital' est idéal. Il automatise votre facturation et vos déclarations.";
            } else if (diagnosticData.profil === 'pme' && diagnosticData.objectif === 'piloter') {
                text = "Pour une **PME** souhaitant **mieux piloter sa trésorerie**, notre 'Pack Pilotage 360' avec tableaux de bord en temps réel est la solution.";
            } else {
                text = "Notre équipe va analyser votre profil (**" + (diagnosticData.profil || 'non défini') + "**) et votre objectif (**" + (diagnosticData.objectif || 'non défini') + "**) et reviendra vers vous rapidement.";
            }
            
            recommendationEl.innerHTML = text;
        }
    }

});