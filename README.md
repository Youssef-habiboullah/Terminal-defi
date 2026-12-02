# Terminal App — un site, deux visages

Même application, mêmes données (`data.json`), deux rendus :
- navigateur (`Accept: text/html`) → page web
- `curl` → texte `text/plain; charset=utf-8`, 80 colonnes

## Structure
- `data.json` : tout le contenu (à remplacer par votre sujet national)
- `lib/render-html.js` / `lib/render-text.js` : les deux affichages
- `lib/handler.js` : reconnaît le client (User-Agent + Accept)
- `api/index.js` + `vercel.json` : déploiement Vercel (fonction serveur)
- `server.js` : lancement local / Render / Railway

## Tester en local
    npm start
    curl -sL --max-time 10 http://localhost:3000
    curl -sL "http://localhost:3000?color=1"      # couleurs ANSI
    curl -sL "http://localhost:3000?format=json"  # données brutes

## Déployer (gratuit)
Vercel : importer le dépôt GitHub, aucune configuration. Ensuite, tester avec le vrai curl depuis un autre réseau (`curl.exe` sous Windows).

## GitHub
    git init && git add . && git commit -m "v1 : site web + version terminal"
    git branch -M main
    git remote add origin https://github.com/VOTRE-NOM/VOTRE-DEPOT.git
    git push -u origin main
