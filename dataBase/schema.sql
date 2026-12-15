
CREATE TABLE categorie (
  id_categorie INT AUTO_INCREMENT PRIMARY KEY,
  nom          VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE plante (
  id_plante    INT AUTO_INCREMENT PRIMARY KEY,
  nom          VARCHAR(100)  NOT NULL,
  prix_vente   DECIMAL(10,2) NOT NULL,
  stock        INT NOT NULL DEFAULT 0,
  seuil_alerte INT NOT NULL DEFAULT 5,
  id_categorie INT NOT NULL,
  CONSTRAINT chk_plante_prix  CHECK (prix_vente >= 0),
  CONSTRAINT chk_plante_stock CHECK (stock >= 0),
  CONSTRAINT fk_plante_categorie
    FOREIGN KEY (id_categorie) REFERENCES categorie (id_categorie)
    ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE fournisseur (
  id_fournisseur INT AUTO_INCREMENT PRIMARY KEY,
  nom            VARCHAR(150) NOT NULL,
  ville          VARCHAR(100),
  telephone      VARCHAR(20)
) ENGINE=InnoDB;

CREATE TABLE fournisseur_plante (
  id_fournisseur INT NOT NULL,
  id_plante      INT NOT NULL,
  prix_achat     DECIMAL(10,2) NOT NULL,
  PRIMARY KEY (id_fournisseur, id_plante),
  CONSTRAINT chk_fp_prix CHECK (prix_achat >= 0),
  CONSTRAINT fk_fp_fournisseur
    FOREIGN KEY (id_fournisseur) REFERENCES fournisseur (id_fournisseur)
    ON DELETE CASCADE,
  CONSTRAINT fk_fp_plante
    FOREIGN KEY (id_plante) REFERENCES plante (id_plante)
    ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE client (
  id_client INT AUTO_INCREMENT PRIMARY KEY,
  nom       VARCHAR(150) NOT NULL,
  ville     VARCHAR(100) NOT NULL,
  telephone VARCHAR(20)  NOT NULL,
  email     VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE commande (
  id_commande   INT AUTO_INCREMENT PRIMARY KEY,
  date_commande DATE NOT NULL DEFAULT (CURRENT_DATE),
  statut        ENUM ('en_attente', 'livree', 'annulee') NOT NULL DEFAULT 'en_attente',
  id_client     INT NOT NULL,
  CONSTRAINT fk_commande_client
    FOREIGN KEY (id_client) REFERENCES client (id_client)
    ON DELETE RESTRICT
) ENGINE=InnoDB;


CREATE TABLE ligne_commande (
  id_commande   INT NOT NULL,
  id_plante     INT NOT NULL,
  quantite      INT NOT NULL,
  prix_unitaire DECIMAL(10,2) NOT NULL,
  PRIMARY KEY (id_commande, id_plante),
  CONSTRAINT chk_lc_quantite CHECK (quantite > 0),
  CONSTRAINT chk_lc_prix     CHECK (prix_unitaire >= 0),
  CONSTRAINT fk_lc_commande
    FOREIGN KEY (id_commande) REFERENCES commande (id_commande)
    ON DELETE CASCADE,
  CONSTRAINT fk_lc_plante
    FOREIGN KEY (id_plante) REFERENCES plante (id_plante)
    ON DELETE RESTRICT
) ENGINE=InnoDB;

SHOW TABLES;