# tjscv-20-07-06
Classe virtuelle - code formateur

## Démarrage rapide
-----------------

1. Installer les dépendances :

```bash
npm install
```

2. Lancer le faux backend (json-server) :

```bash
npm run backend
# cela sert db/db.json sur http://localhost:4456
```

3. Lancer l'application React :

```bash
npm start
```

Remarques
--------
- Si vous préférez ne pas installer `json-server` en devDependencies, vous pouvez lancer `npx json-server --watch db/db.json --port 4456`.
- Le projet configure un proxy de développement pour rediriger les appels `/messages` vers `http://localhost:4456`.