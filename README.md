# Profile Management API

A NestJS RESTful API for managing user profiles with MySQL database and Swagger documentation.

## Features

- RESTful API endpoints for CRUD operations on profiles
- MySQL database integration using TypeORM
- Swagger/OpenAPI documentation
- Input validation using class-validator
- Proper error handling (400, 404, 409)

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **XAMPP** (includes MySQL/MariaDB) - [Download](https://www.apachefriends.org/)
- **Git** (optional, for version control)

## Setup Instructions

### Step 1: Install Dependencies

Clone or download this project, then install the required npm packages:

```bash
npm install
```

### Step 2: Set Up MySQL Database

#### 2.1 Start XAMPP Services

1. Open **XAMPP Control Panel**
2. Start **Apache** and **MySQL** services
3. Ensure both services are running (green status)

#### 2.2 Create Database

1. Open phpMyAdmin: `http://localhost/phpmyadmin`
2. Click on **"New"** in the left sidebar
3. Enter database name: `profile_db`
4. Click **"Create"**

#### 2.3 Set MySQL Root Password (Optional but Recommended)

**Option A: Using XAMPP Shell (Recommended)**

1. In XAMPP Control Panel, click **"Shell"** button
2. In the shell, type:
   ```bash
   mysql -u root
   ```
3. Once connected, set the password:
   ```sql
   ALTER USER 'root'@'localhost' IDENTIFIED BY 'password';
   FLUSH PRIVILEGES;
   exit;
   ```

**Option B: Using phpMyAdmin**

1. Open phpMyAdmin: `http://localhost/phpmyadmin`
2. Log in with username `root` (no password)
3. Click **"User accounts"** tab
4. Find the `root` user (host: `localhost`)
5. Click **"Edit privileges"** (pencil icon)
6. Scroll to **"Change password"** section
7. Enter your password and confirm
8. Click **"Go"**

**Note:** If you prefer no password (XAMPP default), you can skip this step and leave `DB_PASSWORD=` empty in the `.env` file.

### Step 3: Configure Environment Variables

Create a `.env` file in the root directory with the following content (example uses password `password123`):

```env
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=password123
DB_NAME=profile_db
PORT=3000
```

**Important:**
- Replace `password` with your actual MySQL root password (or leave empty if no password)
- If port 3000 is already in use, change `PORT=3000` to another port (e.g., `PORT=3001`)

### Step 4: Run the Application

```bash
# Development mode (with hot-reload)
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

### Step 5: Verify Installation

1. **Check API Status:**
   - Open: `http://localhost:3000/profiles`
   - Should return an empty array `[]` (no profiles yet)

2. **Access Swagger Documentation:**
   - Open: `http://localhost:3000/api`
   - Interactive API documentation with "Try it out" feature

3. **Database Table:**
   - The `profiles` table will be automatically created in your database
   - Check in phpMyAdmin: `profile_db` → `profiles` table

## API Endpoints

### Create Profile
- **POST** `/profiles`
- **Request Body:**
  ```json
  {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "age": 25
  }
  ```
- **Response:** Created profile object with `id` and `createdAt`

### Get All Profiles
- **GET** `/profiles`
- **Response:** Array of all profiles

### Get Profile by ID
- **GET** `/profiles/:id`
- **Response:** Profile object or 404 if not found

### Update Profile
- **PUT** `/profiles/:id`
- **Request Body:** (all fields optional)
  ```json
  {
    "firstName": "Jane",
    "lastName": "Smith",
    "email": "jane.smith@example.com",
    "age": 30
  }
  ```
- **Response:** Updated profile object

### Delete Profile
- **DELETE** `/profiles/:id`
- **Response:** 204 No Content (success) or 404 if not found

## Profile Entity

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | number | Auto | Auto-increment primary key |
| `firstName` | string | Yes | First name of the profile |
| `lastName` | string | Yes | Last name of the profile |
| `email` | string | Yes | Email address (must be unique) |
| `age` | number | No | Age (must be positive if provided) |
| `createdAt` | timestamp | Auto | Auto-generated creation timestamp |

## Validation Rules

- `firstName` and `lastName`: Must not be empty strings
- `email`: Must be a valid email format and unique
- `age`: Must be a positive integer (if provided)

## Error Codes

| Status Code | Description |
|-------------|-------------|
| `400` | Validation error (invalid input data) |
| `404` | Profile not found |
| `409` | Email already exists (conflict) |

## Testing the API

### Using Swagger UI (Recommended)

1. Navigate to `http://localhost:3000/api`
2. Click on any endpoint to expand it
3. Click **"Try it out"** button
4. Fill in the required fields
5. Click **"Execute"**
6. View the response

### Using cURL

```bash
# Create a profile
curl -X POST http://localhost:3000/profiles \
  -H "Content-Type: application/json" \
  -d '{"firstName":"John","lastName":"Doe","email":"john@example.com","age":25}'

# Get all profiles
curl http://localhost:3000/profiles

# Get profile by ID
curl http://localhost:3000/profiles/1

# Update profile
curl -X PUT http://localhost:3000/profiles/1 \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Jane","age":30}'

# Delete profile
curl -X DELETE http://localhost:3000/profiles/1
```

## Troubleshooting

### Port Already in Use
If you get an error that port 3000 is already in use:
- Change `PORT=3001` (or another port) in `.env` file
- Or stop the process using port 3000:
  ```bash
  # Windows PowerShell
  netstat -ano | findstr :3000
  # Find the PID and stop it
  Stop-Process -Id <PID> -Force
  ```

### Database Connection Error
- Verify MySQL is running in XAMPP
- Check that `profile_db` database exists
- Verify username and password in `.env` file match your MySQL credentials
- Ensure `DB_HOST`, `DB_PORT` are correct

### Table Not Created
- The table is created automatically on first run
- Check `synchronize: true` is set in `app.module.ts` (for development only)
- Verify database connection is successful

## Project Structure

```
profile_management/
├── src/
│   ├── profiles/
│   │   ├── dto/
│   │   │   ├── create-profile.dto.ts
│   │   │   └── update-profile.dto.ts
│   │   ├── entities/
│   │   │   └── profile.entity.ts
│   │   ├── profiles.controller.ts
│   │   ├── profiles.service.ts
│   │   └── profiles.module.ts
│   ├── app.module.ts
│   └── main.ts
├── .env
├── package.json
├── tsconfig.json
└── README.md
```

## Technologies Used

- **NestJS** - Progressive Node.js framework
- **TypeScript** - Typed JavaScript
- **TypeORM** - Object-Relational Mapping
- **MySQL** - Relational database
- **Swagger/OpenAPI** - API documentation
- **class-validator** - Validation decorators

## License

MIT

