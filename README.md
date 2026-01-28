# Symmetric Difference Function

## Description

Ce projet implémente une fonction JavaScript `diffArray` qui permet de comparer deux tableaux et de retourner un nouveau tableau contenant uniquement les éléments présents dans un **seul des deux tableaux**, mais **pas dans les deux**.

Cette opération est appelée la **différence symétrique** entre deux tableaux. Elle est utile lorsqu’on souhaite identifier les éléments uniques entre deux listes.

---

## Objectif

L’objectif de ce projet est de créer une fonction qui :

- Prend **deux tableaux** en arguments.
- Compare les éléments des deux tableaux.
- Utilise la méthode `filter()` pour exclure les éléments communs.
- Retourne la **différence symétrique** des deux tableaux.
- Retourne un **tableau vide** s’il n’y a aucune différence.


---

## Fonctionnalités

1. La fonction `diffArray(arr1, arr2)` doit être définie.
2. Elle doit utiliser la méthode `filter`.
3. Elle doit comparer les éléments avec `includes`.
4. Elle doit retourner un **tableau**.
5. Elle doit gérer tous les cas, y compris :
  - Tableaux vides
  - Tableaux identiques
  - Tableaux de tailles différentes


---


## Fonction attendue

```js

function diffArray(arr1, arr2)

```


---

## Exemple d’utilisation

```js
diffArray(["diamond", "stick", "apple"], ["stick", "emerald", "bread"]);
// Retourne ["diamond", "apple", "emerald", "bread"]

diffArray(["pen", "book"], ["book", "pencil", "notebook"]);
// Retourne ["pen", "pencil", "notebook"]

diffArray(["apple", "banana"], []);
// Retourne ["apple", "banana"]

diffArray([], []);
// Retourne []

```

**Explication des exemples :**

- Les éléments communs aux deux tableaux sont exclus.
- Les éléments présents dans un seul tableau sont conservés.
- Deux tableaux identiques retournent un tableau vide.
- Un tableau vide retourne les éléments de l’autre tableau.

---

## Technologies utilisées

| Technologie | Description |
|--------------|-------------|
| **JavaScript (ES6+)** | Langage utilisé pour le script |
| **Node.js** | Environnement d’exécution |
| **VS Code** | Éditeur de code utilisé |


---

##  Lancer le projet

1. **Cloner le dépôt GitHub :**
   ```bash
   git clone https://github.com/idriss-enone/symmetric-difference.git 

2. **Ouvrir le projet :**

  - Ouvrir le dossier dans **VS Code**.
  - Ouvrir le fichier `script.js`.

3. **Exécuter le code :**

```bash
  
  cd symmetric-difference

```

puis

```bash

node script.js

```


---

## Compétences développées

- Manipulation avancée des tableaux
- Utiliser les fonctions d’ordre supérieur `filter()`
- Utilisation de méthode `includes()`
- Comparaison de données
- Logique conditionnelle
- Gestion des cas particuliers (tableaux vides, doublons)
- Compréhension de la différence symétrique
- Écriture de fonctions réutilisables
- Gestion des cas particuliers (tableaux vides, doublons)
- Validation via tests automatisés

---

## Auteur

Projet réalisé par **Idriss Enone** dans le cadre d’un apprentissage en JavaScript.

---