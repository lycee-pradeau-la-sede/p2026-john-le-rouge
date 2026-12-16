# Le donjon : jeu fil rouge de 1re année

> **Règle d'or : ne modifie jamais le dossier `tests/`.** Les tests sont les mêmes pour toute la classe. Si un test te semble faux, parles-en à ton prof.

## Ce qu'il y a dans ton dépôt

| Fichier | À quoi il sert | Tu le modifies ? |
|---|---|---|
| `js/moteur.js` | les règles du jeu, communes à toute la classe | oui, tu écris les fonctions |
| `js/donnees.js` | TON univers : héros, monstres, salles, textes | oui, c'est ton univers |
| `js/affichage.js` | relie le moteur à la page (souris et touches 1 à 4) | oui, à l'étape 5 |
| `index.html`, `style.css` | la page du jeu | oui |
| `essais.js` | tes essais sans navigateur (`node essais.js`) | oui, sous la ligne prévue |
| `essais.html`, `js/controle.js`, `lancer.js` | ton terrain d'essai dans le navigateur et le contrôle du combat | non |
| `tests/` | les tests du moteur, rangés par étape | **jamais** |
| `.github/workflows/` | les tests en ligne et la mise en ligne du jeu | non |

## 1. Récupérer ton dépôt

Sur GitHub, bouton vert **Code**, copie l'adresse de clonage, puis :

```bash
git clone <adresse copiée>
cd <nom du dépôt>
```

## 2. Lancer les tests sur ton ordinateur

Il te faut Node 22 ou plus récent (`node --version` pour vérifier). Dans le dossier du dépôt :

```bash
node --test
```

Pour ne lancer que les tests d'une capsule : `node --test tests/etape-4-j4-combat.test.js`.

Pour tes essais : `node essais.js`. Pour le seul contrôle du combat (capsule J4) : `node lancer.js`, ou `controle()` dans la console d'`essais.html`.

## 3. Lire un échec

Un test vert commence par `✔`, un test rouge par `✖`. Sous chaque `✖`, lis la phrase en français : elle te dit ce qui est attendu et ce que ton code a donné.

```text
✖ J1 : presenter renvoie la fiche du héros
  Error: presenter doit renvoyer la phrase au caractère près (espaces, accents, virgules).
    attendu : "Héros : PV 20, attaque 6, défense 2"
    obtenu  : undefined (rien, as-tu oublié return ?)
```

Compare `attendu` et `obtenu` caractère par caractère. Corrige `js/moteur.js`, relance `node --test`, recommence autant que tu veux. Au début de l'année, presque tout est rouge : c'est normal, chaque capsule fait passer ses tests au vert.

## 4. Le circuit de chaque nouveauté

1. Crée une branche : `git switch -c combat`.
2. Travaille, puis `git add`, `git commit -m "Ajoute le combat"` (message à l'impératif).
3. Pousse ta branche : `git push -u origin combat`.
4. Sur GitHub, onglet **Actions** : les tests se relancent tout seuls. Rouge ? Ouvre le test en échec et lis-le comme au point 3.
5. Ouvre une **pull request** de ta branche vers `main` (onglet Pull requests, bouton New pull request).
6. Un **autre binôme** relit ta pull request et laisse ses remarques. Tu corriges sur la même branche, les tests repartent tout seuls.
7. Tests verts et relecture approuvée : tu **fusionnes** (bouton Merge pull request).
8. Sur `main`, le workflow **Pages** publie ton jeu sur **GitHub Pages** (onglet Actions, workflow Pages, pour trouver l'adresse). Il est publié même si des tests sont rouges : les tests servent à toi, pas à la publication.

## 5. Jouer

Ouvre `index.html` dans ton navigateur, ou l'adresse GitHub Pages. Chaque action se joue à la souris ou avec les touches 1, 2, 3, 4 (ou A, B, C, D).


