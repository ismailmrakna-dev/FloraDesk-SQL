# FloraDesk SQL & Docker

## 🐳 Docker Environment

FloraDesk uses Docker Compose to run a MySQL database and phpMyAdmin in separate containers.

### Technologies

| Technology | Purpose |
|---|---|
| Docker | Containerization |
| Docker Compose | Manage database services |
| MySQL 8.4 | Relational database management system |
| phpMyAdmin 5.2 | Web interface for managing MySQL |
| SQL | Database creation, manipulation and queries |

### Docker Services

The `docker-compose.yml` file defines two services:

| Service | Container | Port | Description |
|---|---|---|---|
| MySQL | `floradesk-db` | `3307:3306` | Database server |
| phpMyAdmin | `floradesk-pma` | `8080:80` | Database management interface |

### Database Configuration

- **Database name:** `floradesk`
- **MySQL version:** `8.4`
- **Username:** `root`
- **Password:** `root` (local development only)
- **Host port:** `3307`
- **Database storage:** Docker named volume `db_data`

> The Docker volume ensures that database data persists when containers are stopped or restarted.

## 🚀 Getting Started

### 1. Prerequisites

Install the following tools:

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/)

Make sure Docker Desktop is running.

### 2. Clone the Repository

```bash
git clone https://github.com/ismailmrakna-dev/FloraDesk-SQL.git
cd FloraDesk-SQL
```

### 3. Start Docker Containers

Run the following command from the project root:

```bash
docker compose up -d
```

This command starts MySQL and phpMyAdmin in the background.

Check the containers:

```bash
docker compose ps
```

Check database logs:

```bash
docker compose logs db
```

### 4. Access phpMyAdmin

Open your browser:

http://localhost:8080

Login credentials:

- Server: `db`
- Username: `root`
- Password: `root`

Select the `floradesk` database to manage its tables and data.

## 🗄️ Database Structure

The database is designed to manage plants, categories, suppliers, customers and orders.

### Tables

| Table | Description |
|---|---|
| `categorie` | Stores plant categories |
| `plante` | Stores plant information, prices and stock |
| `fournisseur` | Stores supplier information |
| `fournisseur_plante` | Connects suppliers with the plants they provide |
| `client` | Stores customer information |
| `commande` | Stores customer orders |
| `ligne_commande` | Stores plants and quantities included in each order |

### Relationships

- One category can contain multiple plants.
- A supplier can provide multiple plants, and a plant can have multiple suppliers.
- One client can place multiple orders.
- One order contains multiple plants.
- A plant can appear in multiple orders.

The database uses primary keys, foreign keys, composite primary keys, unique constraints and CHECK constraints to maintain data integrity.

## 📂 SQL Files

All database scripts are located in the `dataBase/` directory.

```text
FloraDesk-SQL/
│
├── dataBase/
│   ├── schema.sql
│   ├── data.sql
│   ├── requetes.sql
│   └── floraDeskERD.png
│
├── docker-compose.yml
└── README.md
```

### 1. schema.sql

Creates the database tables and defines:

- Primary keys (PK)
- Foreign keys (FK)
- Relationships between tables
- Constraints (NOT NULL, UNIQUE, CHECK)
- Referential integrity rules

### 2. data.sql

Inserts sample data into the database:

- Categories
- Plants
- Suppliers
- Supplier-plant relationships
- Clients
- Orders
- Order details

### 3. requetes.sql

Contains SQL queries used to retrieve and analyze information, including:

- SELECT, WHERE and ORDER BY
- JOIN operations
- GROUP BY and HAVING
- Subqueries
- EXISTS and NOT EXISTS
- Stock and order analysis

### 4. floraDeskERD.png

Visual representation of the database entities, attributes and relationships.

## ⚙️ Execute SQL Files

You can execute SQL scripts directly from PowerShell without opening the MySQL console.

Make sure you are in the project root directory.

**Create the database structure:**

```powershell
Get-Content .\dataBase\schema.sql | docker compose exec -T db mysql -u root -proot floradesk
```

**Insert sample data:**

```powershell
Get-Content .\dataBase\data.sql | docker compose exec -T db mysql -u root -proot floradesk
```

**Execute SQL queries:**

```powershell
Get-Content .\dataBase\requetes.sql | docker compose exec -T db mysql -u root -proot floradesk
```

> Important: Execute `schema.sql` before `data.sql`, then execute `requetes.sql`. Importing seed data into an already populated database may cause duplicate IDs or foreign-key errors. Use a clean database for a fresh import.

## 💻 MySQL Command Line

You can also access the MySQL console inside the Docker container:

```bash
docker compose exec db mysql -u root -p floradesk
```

Enter the password when prompted.

Useful commands:

```sql
SHOW DATABASES;

USE floradesk;

SHOW TABLES;

DESCRIBE plante;

SELECT * FROM plante;

EXIT;
```

## 🖥️ MySQL Workbench Connection

You can connect to the Docker MySQL server using MySQL Workbench.

| Setting | Value |
|---|---|
| Connection Method | Standard TCP/IP |
| Hostname | `127.0.0.1` |
| Port | `3307` |
| Username | `root` |
| Password | `root` |

Click **Test Connection**, then connect to the `floradesk` database.

## 🛑 Stop Docker Containers

Stop the services:

```bash
docker compose down
```

The `db_data` volume is preserved, so your database information remains available the next time you start the containers.

To restart:

```bash
docker compose up -d
```

> Warning: `docker compose down -v` also removes the named database volume and permanently deletes its stored database data.

---

## 👨‍💻 Author

**Ismail Mrakna**

[GitHub – ismailmrakna-dev](https://github.com/ismailmrakna-dev)

**Project:** FloraDesk — SQL & Database Management

