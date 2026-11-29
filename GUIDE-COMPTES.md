# Activer les comptes Zoé

Le code est prêt. La connexion par email fonctionne déjà pour l'équipe ; Google et Facebook affichent « bientôt » tant qu'ils ne sont pas activés. Quatre réglages, une seule fois.

Adresse de retour à utiliser partout : `https://digawtsdyqrwqtfgheql.supabase.co/auth/v1/callback`

## 1. Supabase : adresses autorisées (2 min)
supabase.com > projet **zoe** > Authentication > URL Configuration
- Site URL : `https://moubarak-235.github.io/zoe/`
- Redirect URLs : ajouter `https://moubarak-235.github.io/zoe/`

## 2. Google (10 min)
1. console.cloud.google.com > créer un projet « Zoé ».
2. API et services > Écran de consentement OAuth : type Externe, nom « Zoé », email d'assistance, domaine `moubarak-235.github.io`, lien de confidentialité `https://moubarak-235.github.io/zoe/confidentialite.html`. Publier l'application.
3. Identifiants > Créer > ID client OAuth > Application Web. Origine JavaScript : `https://moubarak-235.github.io`. URI de redirection : l'adresse de retour ci-dessus.
4. Copier l'ID client et le secret dans Supabase > Authentication > Sign In / Providers > Google, activer, enregistrer.

## 3. Facebook (15 min)
1. developers.facebook.com > Mes apps > Créer une app > cas d'usage « Authentifier et demander des données avec Facebook Login ».
2. Paramètres de l'app > Général : URL de politique de confidentialité et URL d'instructions de suppression des données = `https://moubarak-235.github.io/zoe/confidentialite.html`. Catégorie : Style de vie.
3. Facebook Login > Paramètres : URI de redirection OAuth valides = l'adresse de retour ci-dessus. Permissions : `email` et `public_profile`.
4. Copier l'ID de l'app et la clé secrète dans Supabase > Providers > Facebook, activer.
5. Passer l'app en mode « Live » (publiée) pour que tout le monde puisse se connecter.

## 4. Email pour tous (10 min)
L'envoi d'emails inclus dans Supabase ne fonctionne que vers les membres de l'équipe, avec très peu d'envois par heure. Pour le public :
1. Créer un compte gratuit sur resend.com, vérifier un domaine (par exemple celui de SEMEA).
2. Supabase > Authentication > Emails > SMTP Settings : activer, hôte `smtp.resend.com`, port 465, utilisateur `resend`, mot de passe = clé API Resend, expéditeur `zoe@ton-domaine`.
3. Facultatif : personnaliser le modèle « Magic Link » en français.

## Suivi
- Comptes créés : Supabase > Authentication > Users.
- Événements : GoatCounter `zoe-semea` (compte-cree, compte-tentative, compte-supprime).
