-- requete 1 : afficher plantes avec nom categorie
SELECT p.nom AS Nom_plante, p.prix_vente, p.stock, p.seuil_alerte,  c.nom AS nom_categorie FROM plante p
JOIN categorie   c  ON c.id_categorie = p.id_categorie ORDER BY
   Nom_plante;

-- requete 2: Les plantes en stock critique (stock inférieur ou égal au seuil)
SELECT p.nom AS Nom_plante, p.stock, c.nom AS nom_categorie FROM plante p
JOIN categorie   c  ON c.id_categorie = p.id_categorie  WHERE p.stock >= 5; 

-- requete 3: Le nombre de plantes par catégorie, catégories vides comprises
SELECT c.nom AS nom_categorie,
   COUNT(c.nom) AS categorie_count FROM plante p
   JOIN categorie c  ON c.id_categorie = p.id_categorie
   GROUP BY c.nom ORDER BY categorie_count ;

-- requete 4: La valeur du stock (prix × stock) par catégorie.
SELECT c.nom AS nom_categorie,
   SUM(p.stock*p.prix_vente) AS categorie_count FROM plante p
   JOIN categorie c  ON c.id_categorie = p.id_categorie
   GROUP BY c.nom ORDER BY categorie_count DESC;

-- requete 5: Les plantes jamais commandées.
SELECT * FROM plante p WHERE NOT EXISTS ( SELECT * FROM ligne_commande lc WHERE lc.id_plante = p.id_plante);

-- requete 6: Les clients qui n'ont jamais commandé.
SELECT * FROM client cl 
   WHERE NOT EXISTS ( SELECT * FROM commande cm WHERE cm.id_client = cl.id_client);

-- requete 7: Le détail d'une commande : plantes, quantités, sous-totaux.
SELECT lc.id_commande, p.nom AS nom_plante, lc.quantite AS quantite, lc.prix_unitaire, (lc.quantite * lc.prix_unitaire) AS sous_total
FROM ligne_commande lc
JOIN plante p
    ON p.id_plante = lc.id_plante
ORDER BY lc.id_commande;  

-- requete 8: Le total de chaque commande.

-- SELECT
--     id_commande,
--     SUM(sous_total) AS total
-- FROM (SELECT
--     lc.id_commande,
--     p.nom AS nom_plante,
--     lc.quantite AS quantite,
--     lc.prix_unitaire,
--     (lc.quantite * lc.prix_unitaire) AS sous_total
-- FROM ligne_commande lc
-- JOIN plante p
--     ON p.id_plante = lc.id_plante
-- ORDER BY lc.id_commande)
-- GROUP BY id_commande;
SELECT
    lc.id_commande,
    SUM(lc.quantite * lc.prix_unitaire) AS total
FROM ligne_commande lc
GROUP BY lc.id_commande;

-- requete 9: Le chiffre d'affaires par ville (commandes livrées seulement).
SELECT
    cl.ville,
    SUM(lc.quantite * lc.prix_unitaire) AS Chiffres_daffaires
FROM commande cm
JOIN ligne_commande lc
    ON lc.id_commande = cm.id_commande
JOIN client cl
    ON cl.id_client = cm.id_client 
GROUP BY cl.ville  

-- requete 10: Les 3 plantes les plus vendues, en quantité.
SELECT
    p.nom AS nom_plante,
    SUM(lc.quantite) AS quantitePL
FROM ligne_commande lc
JOIN plante p
    ON p.id_plante = lc.id_plante
GROUP BY p.nom
ORDER BY quantitePL DESC 
LIMIT 3; 

-- requete 11: Le fournisseur le moins cher pour chaque plante.
SELECT
    p.nom AS nom_plante,
    f.nom AS nom_Fournisseur,
    fp.prix_achat AS prix_achat
FROM fournisseur_plante fp
JOIN plante p
    ON p.id_plante = fp.id_plante
JOIN fournisseur f
    ON f.id_fournisseur = fp.id_fournisseur 
WHERE fp.prix_achat = (
    SELECT MIN(fp2.prix_achat)
    FROM fournisseur_plante fp2
    WHERE fp2.id_plante = fp.id_plante
);    

-- requete 12: La marge de chaque plante (prix de vente moins le plus petit prix d'achat).
SELECT
    p.nom AS nom_plante,
    f.nom AS nom_Fournisseur,
    p.prix_vente-fp.prix_achat AS margeVente
FROM fournisseur_plante fp
JOIN plante p
    ON p.id_plante = fp.id_plante
JOIN fournisseur f
    ON f.id_fournisseur = fp.id_fournisseur 
WHERE p.prix_vente-fp.prix_achat = (
    SELECT MIN(p2.prix_vente-fp2.prix_achat)
    FROM fournisseur_plante fp2
    JOIN plante p2
    ON p2.id_plante = fp.id_plante
    WHERE fp2.id_plante = fp.id_plante
);


-- requete 13: Le client qui a dépensé le plus.
SELECT
    cl.nom AS client_Nom,
    SUM(lc.quantite * lc.prix_unitaire) AS depenses
FROM commande cm
JOIN ligne_commande lc
    ON lc.id_commande = cm.id_commande
JOIN client cl
    ON cl.id_client = cm.id_client 
WHERE cm.statut='livree'    
GROUP BY cl.nom
ORDER BY depenses DESC LIMIT 1; 


-- requete 14: Une vue vstockcritique.
SELECT p.nom AS Nom_plante, p.stock, c.nom AS nom_categorie FROM plante p
JOIN categorie   c  ON c.id_categorie = p.id_categorie  WHERE p.stock <5; 

-- Un INSERT, un UPDATE et un DELETE.
-- categories table
INSERT INTO categorie (nom) VALUES
('Plantes medicinales'),
('Cactus et succulentes'),
('Agrumes'),
('Fleurs'),
('Plantes grimpantes');

UPDATE categorie
SET nom = 'PLant Aromatique'
WHERE nom = 'Aromatique';
DELETE FROM categorie
WHERE nom = 'Decoration';


-- plantes table
 INSERT INTO plante
(nom, prix_vente, stock, seuil_alerte, id_categorie)
VALUES
('Camomille Romaine', 22.00, 35, 5, 1),
('Lavande Vraie', 30.00, 18, 5, 1),
('Menthe Marocaine', 14.00, 50, 8, 1),
('Aloe Vera', 28.00, 25, 5, 2),
('Cactus Echinopsis', 40.00, 12, 3, 2),
('Echeveria Elegans', 32.00, 20, 5, 2),
('Mandarinier', 110.00, 8, 2, 3),
('Oranger Navel', 125.00, 10, 2, 3),
('Citronnier Eureka', 115.00, 6, 2, 3),
('Geranium Rouge', 35.00, 30, 5, 4),
('Tulipe Jaune', 18.00, 45, 10, 4),
('Hibiscus Rose', 48.00, 14, 4, 4),
('Bougainvillier Violet', 70.00, 16, 4, 5),
('Jasmin Blanc', 55.00, 22, 5, 5),
('Passiflore Bleue', 65.00, 9, 3, 5);

UPDATE categorie
SET nom = 'PLant Aromatique'
WHERE nom = 'Aromatique';
DELETE FROM categorie
WHERE nom = 'Decoration';


-- client table
INSERT INTO client (nom, ville, telephone, email) VALUES
('Karim El Mansouri', 'Casablanca', '0622000101', 'karim.mansouri@example.com'),
('Imane Berrada', 'Rabat', '0622000102', 'imane.berrada@example.com'),
('Hamza Chraibi', 'Agadir', '0622000103', 'hamza.chraibi@example.com'),
('Meryem Fassi', 'Fes', '0622000104', 'meryem.fassi@example.com'),
('Anas Lahlou', 'Marrakech', '0622000105', 'anas.lahlou@example.com'),
('Salma Bennani', 'Safi', '0622000106', 'salma.bennani@example.com'),
('Rachid Tahiri', 'Tanger', '0622000107', 'rachid.tahiri@example.com'),
('Nour El Amrani', 'Meknes', '0622000108', 'nour.amrani@example.com');

UPDATE categorie
SET nom = 'PLant Aromatique'
WHERE nom = 'Aromatique';
DELETE FROM categorie
WHERE nom = 'Fleurs';


-- commandes table
INSERT INTO commande (date_commande, statut, id_client) VALUES
('2026-12-01', 'livree', 1),
('2026-12-02', 'livree', 2),
('2026-12-03', 'en_attente', 3),
('2026-12-04', 'livree', 4),
('2026-12-05', 'annulee', 5),
('2026-12-06', 'livree', 6),
('2026-12-07', 'en_attente', 7),
('2026-12-08', 'livree', 8),
('2026-12-09', 'livree', 1),
('2026-12-10', 'en_attente', 3);
UPDATE categorie
SET nom = 'PLant Aromatique'
WHERE nom = 'Aromatique';
DELETE FROM categorie
WHERE nom = 'Decoration';


-- fournisseur table
INSERT INTO fournisseur (nom, ville, telephone) VALUES
('Les Jardins du Rif', 'Tanger', '0539000101'),
('Flora Mediterranee', 'Agadir', '0528000102'),
('Pepiniere Al Waha', 'Marrakech', '0524000103'),
('Eco Plantes Maroc', 'Rabat', '0537000104');
UPDATE categorie
SET nom = 'PLant Aromatique'
WHERE nom = 'Aromatique';
DELETE FROM categorie
WHERE nom = 'Decoration';


-- fournisseur_plante table
INSERT INTO fournisseur_plante
(id_fournisseur, id_plante, prix_achat)
VALUES
(1, 1, 11.00),
(2, 1, 12.00),
(3, 2, 16.00),
(4, 2, 18.00),
(1, 3, 7.00),
(2, 3, 8.00),
(3, 4, 15.00),
(4, 4, 17.00),
(1, 5, 23.00),
(2, 6, 19.00),
(3, 7, 75.00),
(4, 7, 78.00),
(1, 8, 85.00),
(2, 9, 79.00),
(3, 10, 20.00),
(4, 10, 22.00),
(1, 11, 9.00),
(2, 11, 10.00),
(3, 12, 28.00),
(4, 13, 42.00),
(1, 13, 45.00),
(2, 14, 30.00),
(3, 14, 32.00),
(4, 15, 38.00);

UPDATE categorie
SET nom = 'PLant Aromatique'
WHERE nom = 'Aromatique';
DELETE FROM categorie
WHERE nom = 'Decoration';



-- ligne commande table
INSERT INTO ligne_commande
(id_commande, id_plante, quantite, prix_unitaire)
VALUES
(1, 1, 3, 22.00),
(1, 4, 2, 28.00),
(1, 10, 4, 35.00),
(2, 2, 2, 30.00),
(2, 3, 5, 14.00),
(3, 7, 1, 110.00),
(3, 8, 2, 125.00),
(4, 5, 2, 40.00),
(4, 6, 3, 32.00),
(4, 11, 5, 18.00),
(5, 9, 1, 115.00),
(5, 12, 2, 48.00),
(6, 13, 2, 70.00),
(6, 14, 3, 55.00),
(7, 1, 4, 22.00),
(7, 15, 1, 65.00),
(8, 3, 6, 14.00),
(8, 10, 2, 35.00),
(8, 12, 1, 48.00),
(9, 4, 3, 28.00),
(9, 7, 1, 110.00),
(10, 2, 2, 30.00),
(10, 8, 1, 125.00),
(10, 13, 2, 70.00);

UPDATE categorie
SET nom = 'PLant Aromatique'
WHERE nom = 'Aromatique';-- DELETE 7 : CATEGORIE
DELETE FROM categorie
WHERE nom = 'Decoration';

SELECT * FROM categorie WHERE nom LIKE 'FD Demo%';
SELECT * FROM plante WHERE nom LIKE 'FD Demo%';
SELECT * FROM fournisseur WHERE nom LIKE 'FD Demo%';
SELECT * FROM fournisseur_plante;
SELECT * FROM client WHERE nom LIKE 'FD Demo%';
SELECT * FROM commande;
SELECT * FROM ligne_commande;


