# Audit SEO technique initial

## Vérifications réalisées

- Pages publiques avec titre, méta-description, canonical et Open Graph.
- Une balise H1 sur les pages publiques principales.
- Sitemap XML mis à jour avec `guides.html` et `conditions.html`.
- `robots.txt` autorise l’exploration publique et référence le sitemap.
- Données Organization/WebSite sur l’accueil et Article sur les guides.
- Images principales avec attributs `alt` et chargement différé sur les cartes.
- Liens internes contrôlés : aucune cible locale manquante détectée.
- Page admin protégée par `noindex,nofollow`.
- Checkout conservé comme parcours local WhatsApp.
- Pages principales testées localement avec réponse HTTP 200.
- Scripts contrôlés avec `node --check` et pages chargées sans erreur console.

## Limites restantes

- Le site reste statique : le CMS du dashboard utilise localStorage et n’est pas une base multi-utilisateur.
- Les images produit distantes devraient être copiées et converties en WebP/AVIF avant une mise en production stricte.
- Les redirections HTTP/HTTPS et les codes 404 doivent être configurés par l’hébergeur.
- Les performances Lighthouse en production dépendent de l’hébergement, des images distantes et des polices Google.
- Il faut valider les textes commerciaux, les conditions et les droits de diffusion avec un professionnel avant publication.
