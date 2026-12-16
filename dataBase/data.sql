USE floradesk
INSERT INTO categorie (nom) VALUES
('Aromatique'),
("Plante d'intérieur"),
('Arbre fruitier'),
('Succulente'),
('Plante ornementale');
INSERT INTO plante (nom, prix_vente, stock, seuil_alerte, id_categorie) VALUES
('Menthe Verte', 15.00, 46, 5, 1),
('Menthe Poivree', 35.00, 7, 5, 1),
( 'Basilic Grand Vert', 19.00, 23, 5, 1),
('Basilic Pourpre', 16.00, 1, 5, 1),
( 'Romarin Officinal', 15.50, 53, 5, 1),
( 'Thym Commun', 35.00, 49, 5, 1),
('Thym Citron', 29.00, 63, 5, 1),
( 'Sauge Officinale', 30.00, 0, 5, 1),
('Persil Plat', 13.00, 33, 5, 1),
('Persil Frise', 14.50, 7, 5, 1),
('Coriandre Fraiche', 19.00, 19, 5, 1),
('Ciboulette Commune', 31.00, 4, 5, 1),
('Verveine Odorante', 29.00, 7, 5, 1),
('Origan Commun', 34.00, 18, 5, 1),
('Marjolaine Douce', 34.50, 47, 5, 1),
('Laurier Sauce', 25.00, 4, 5, 1),
('Melisse Officinale', 26.00, 20, 5, 1),
('Estragon Francais', 20.00, 43, 5, 1),
('Aneth Odorant', 12.00, 57, 5, 1),
('Fenouil Bronze', 34.50, 1, 5, 1),
('Sarriette des Montagnes', 22.00, 33, 5, 1),
('Rosier Rouge', 45.00, 18, 5, 2),
('Hortensia Bleu', 55.00, 9, 5, 2),
('Citronnier', 120.00, 6, 5, 3),
('Jasmin Etoile', 65.00, 12, 5, 4);
INSERT INTO fournisseur ( nom, ville, telephone) VALUES
('Pepinieres Atlas', 'Casablanca', '0522000001'),
('Jardin du Sud', 'Agadir', '0528000002'),
('Nature et Plantes', 'Marrakech', '0524000003'),
('Green Maroc', 'Rabat', '0537000004');


INSERT INTO fournisseur_plante (id_fournisseur, id_plante, prix_achat) VALUES
(1, 1, 8.00), (2, 1, 9.00),
(1, 2, 20.00), (3, 2, 21.00),
(2, 3, 10.00), (4, 3, 11.00),
(1, 4, 8.50),
(3, 5, 8.00), (4, 5, 8.75),
(2, 6, 19.00),
(1, 7, 16.00), (3, 7, 17.00),
(4, 8, 17.00),
(1, 9, 7.00),
(2, 10, 7.50),
(3, 11, 10.00), (4, 11, 11.00),
(1, 12, 16.00),
(2, 13, 15.00),
(3, 14, 18.00),
(4, 15, 19.00),
(1, 16, 13.00),
(2, 17, 14.00), (3, 17, 15.00),
(4, 18, 11.00),
(1, 19, 6.00),
(2, 20, 18.00),
(3, 21, 12.00),
(1, 22, 27.00), (4, 22, 29.00),
(2, 23, 32.00),
(3, 24, 75.00), (4, 24, 78.00),
(1, 25, 38.00);


INSERT INTO client ( nom, ville, telephone, email)  VALUES
( 'Ahmed Benali', 'Casablanca', '0611000001', 'ahmed.benali@example.com'),
( 'Sara Amrani', 'Rabat', '0611000002', 'sara.amrani@example.com'),
('Youssef Alaoui', 'Marrakech', '0611000003', 'youssef.alaoui@example.com'),
( 'Lina Haddad', 'Agadir', '0611000004', 'lina.haddad@example.com'),
('Omar Idrissi', 'Casablanca', '0611000005', 'omar.idrissi@example.com'),
( 'Nadia Karim', 'Fes', '0611000006', 'nadia.karim@example.com'),
( 'Mehdi Saidi', 'Rabat', '0611000007', 'mehdi.saidi@example.com'),
( 'Salma Tazi', 'Tanger', '0611000008', 'salma.tazi@example.com');


INSERT INTO commande (date_commande, statut, id_client) VALUES
( '2026-11-20', 'livree', 1),
('2026-11-22', 'livree', 2),
('2026-11-25', 'en_attente', 3),
('2026-11-28', 'livree', 1),
('2026-12-01', 'annulee', 4),
('2026-12-03', 'livree', 5),
('2026-12-05', 'livree', 6),
('2026-12-08', 'en_attente', 7),
('2026-12-10', 'livree', 2),
('2026-12-12', 'livree', 8);


INSERT INTO ligne_commande (id_commande, id_plante, quantite, prix_unitaire) VALUES
(1, 1, 5, 15.00),
(1, 3, 3, 19.00),
(1, 22, 2, 45.00),

(2, 2, 2, 35.00),
(2, 9, 4, 13.00),

(3, 24, 1, 120.00),
(3, 25, 2, 65.00),

(4, 6, 3, 35.00),
(4, 7, 2, 29.00),
(4, 23, 1, 55.00),

(5, 4, 2, 16.00),
(5, 12, 2, 31.00),

(6, 15, 4, 34.50),
(6, 19, 5, 12.00),

(7, 5, 2, 15.50),
(7, 14, 3, 34.00),
(7, 21, 2, 22.00),

(8, 8, 1, 30.00),
(8, 16, 2, 25.00),

(9, 1, 10, 15.00),
(9, 11, 3, 19.00),
(9, 17, 2, 26.00),

(10, 22, 3, 45.00),
(10, 24, 1, 120.00);