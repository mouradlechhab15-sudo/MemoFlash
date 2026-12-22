# MemoFlash – Application de révision avec des cartes mémoire

**Réalisé par :** Mourad Lechhab

**Encadré par :** Mme BOUZYANE WAHIBA

**Établissement :** OFPPT-CFPMS

**Filière :** Développement Digital

**Année de formation :** 2026–2027

---

## Table des matières

- [Introduction](#introduction)

- [Objectifs du projet](#objectifs-du-projet)

- [Fonctionnalités](#fonctionnalités)

- [Technologies utilisées](#technologies-utilisées)

- [Architecture technique du projet](#architecture-technique-du-projet)

- [Présentation des interfaces et du code](#présentation-des-interfaces-et-du-code)

- [Installation et lancement](#installation-et-lancement)

- [Conclusion](#conclusion)

---

## 1. Introduction

Dans le cadre du module React, nous avons réalisé **MemoFlash**, une application web qui permet aux utilisateurs d'organiser leurs révisions à l'aide de cartes mémoire.

Le principe est simple : l'utilisateur crée des paquets contenant plusieurs cartes. Chaque carte contient une question et une réponse. Il peut ensuite réviser ses cartes et suivre sa progression.

L'application a été développée avec React et Vite. Les données sont sauvegardées dans le navigateur grâce à LocalStorage.

### Page d'accueil

![Page d'accueil de MemoFlash](./images/home.png)

---

## 2. Objectifs du projet

Les principaux objectifs de ce projet sont :

- Mettre en pratique les notions apprises en React.

- Créer une interface simple et facile à utiliser.

- Apprendre à gérer les composants et les états.

- Utiliser Context API pour partager les données.

- Sauvegarder les informations avec LocalStorage.

- Organiser les révisions et suivre les résultats.

---

## 3. Fonctionnalités

L'application MemoFlash propose plusieurs fonctionnalités :

### Gestion des paquets

- Ajouter un nouveau paquet.

- Modifier un paquet existant.

- Supprimer un paquet.

- Ajouter et gérer les cartes dans chaque paquet.

- Importer et exporter des données au format JSON.

### Révision des cartes

- Afficher une question puis découvrir sa réponse.

- Retourner une carte pour afficher la réponse.

- Évaluer son niveau de compréhension : Difficile, Moyen ou Facile.

- Organiser les prochaines révisions selon les réponses.

### Statistiques

- Afficher le nombre de paquets et de cartes.

- Suivre le nombre de révisions.

- Consulter le taux de réussite.

- Voir les cartes à réviser.

- Suivre la progression des révisions.

---

## 4. Technologies utilisées

| Technologie | Rôle |

|---|---|

| React | Création de l'interface utilisateur |

| JavaScript | Gestion de la logique de l'application |

| Vite | Lancement et développement du projet |

| HTML | Structure des pages |

| CSS | Mise en forme et design |

| React Router | Navigation entre les pages |

| Context API | Partage des données entre les composants |

| LocalStorage | Sauvegarde des données dans le navigateur |

---

## 5. Architecture technique du projet

Le projet est organisé en plusieurs dossiers afin de séparer les différentes parties de l'application.

### Structure du projet

![Structure du projet dans VS Code](./images/project-structure.png)

Les principaux dossiers sont :

- `components` : contient les composants réutilisables.

- `context` : contient le contexte utilisé pour partager les données.

- `hooks` : contient les hooks personnalisés.

- `pages` : contient les différentes pages de l'application.

---

## 6. Présentation des interfaces et du code

### 6.1 Gestion des paquets – Decks.jsx

Le fichier `Decks.jsx` permet de gérer les paquets de cartes. Il utilise les fonctions permettant d'ajouter, modifier et supprimer les paquets.

**Code de gestion des paquets :**

![Code Decks.jsx](./images/decks-code.png)

**Résultat dans le navigateur :**

![Interface de gestion des paquets](./images/decks-interface.png)

### 6.2 Révision des cartes – Review.jsx

Le fichier `Review.jsx` permet à l'utilisateur de réviser les cartes. Il peut afficher une question, découvrir sa réponse et choisir son niveau de compréhension.

**Code de la révision :**

![Code Review.jsx](./images/review-code.png)

**Résultat dans le navigateur :**

![Interface de révision](./images/review-interface.png)

### 6.3 Sauvegarde des données – useLocalStorage.js

Le hook personnalisé `useLocalStorage.js` permet de sauvegarder les données dans le navigateur.

Grâce à LocalStorage, les informations restent disponibles même après l'actualisation de la page.

**Code de sauvegarde :**

![Code useLocalStorage.js](./images/storage-code.png)

### 6.4 Gestion globale des données – DeckContext.jsx

Le fichier `DeckContext.jsx` utilise Context API pour partager les données des paquets et des cartes entre les différents composants.

Il permet également de centraliser les opérations de gestion des données.

**Code du contexte :**

![Code DeckContext.jsx](./images/context-code.png)

### 6.5 Statistiques – Statistics.jsx

Le fichier `Statistics.jsx` permet d'afficher les statistiques de l'utilisateur et de suivre sa progression dans les révisions.

**Code des statistiques :**

![Code Statistics.jsx](./images/statistics-code.png)

**Résultat dans le navigateur :**

![Interface des statistiques](./images/statistics-interface.png)

---

## 7. Installation et lancement

Pour exécuter le projet sur un ordinateur, il faut suivre les étapes suivantes.

### Prérequis

- Node.js installé.

- npm installé.

- Visual Studio Code ou un autre éditeur de code.

- Un navigateur web.

### Étape 1 : Ouvrir le projet

Ouvrir le dossier du projet dans Visual Studio Code.

### Étape 2 : Installer les dépendances

Dans le terminal, exécuter :

```bash

npm install

```

### Étape 3 : Lancer l'application

Exécuter la commande :

```bash

npm run dev

```

### Étape 4 : Accéder à l'application

Ouvrir dans le navigateur l'adresse locale affichée dans le terminal par Vite.

---

## 8. Conclusion

La réalisation de MemoFlash nous a permis de pratiquer plusieurs notions importantes de React, notamment les composants, les hooks, Context API et la gestion des états.

Ce projet nous a également permis de comprendre comment sauvegarder les données dans le navigateur et comment créer une application interactive.

MemoFlash est une application qui facilite l'organisation des révisions et permet de suivre sa progression.




### Schéma détaillé de l'architecture

![Architecture technique détaillée de MemoFlash](./images/architecture-technique.png)

