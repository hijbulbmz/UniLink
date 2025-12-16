# How to Run UniLink Backend Application

## Prerequisites

1. **Java JDK 17** (or compatible version)
2. **Maven** (for building and running)
3. **MySQL Database** (running on localhost:3306)
4. **MySQL Database Setup**:
   - Database name: `unilink`
   - Username: `root`
   - Password: `1692` (as configured in `DBConnection.java`)

## Step 1: Setup MySQL Database

1. Make sure MySQL is running
2. Create the database:
   ```sql
   CREATE DATABASE unilink;
   USE unilink;
   ```
3. Create the users table:
   ```sql
   CREATE TABLE users (
       id VARCHAR(50) PRIMARY KEY,
       role VARCHAR(20) NOT NULL,
       name VARCHAR(100) NOT NULL,
       email VARCHAR(100) NOT NULL,
       password VARCHAR(100) NOT NULL,
       organization VARCHAR(100),
       phone VARCHAR(20)
   );
   ```

## Step 2: Build the Project

Open a terminal in the project directory and run:

```bash
mvn clean compile
```

Or to build the WAR file:

```bash
mvn clean package
```

## Step 3: Run the Application

### Option A: Using Maven Tomcat Plugin (Easiest)

```bash
mvn tomcat7:run
```

The application will start at: **http://localhost:8080/UniLink_Backend**

### Option B: Using Standalone Tomcat

1. Download and install Apache Tomcat 9 or 10
2. Copy the WAR file from `target/UniLink_Backend.war` to Tomcat's `webapps` folder
3. Start Tomcat
4. Access: **http://localhost:8080/UniLink_Backend**

### Option C: Using IDE (IntelliJ IDEA / Eclipse)

1. **IntelliJ IDEA**:
   - Right-click on `pom.xml` → Maven → Reload Project
   - Add Tomcat configuration: Run → Edit Configurations → Add → Tomcat Server → Local
   - Set Deployment: Add → Artifact → `UniLink_Backend:war`
   - Set Application context: `/UniLink_Backend`
   - Run the configuration

2. **Eclipse**:
   - Right-click project → Run As → Run on Server
   - Select Tomcat server

## Step 4: Access the Application

Once running, access:

- **Homepage**: http://localhost:8080/UniLink_Backend/index.html
- **Login**: http://localhost:8080/UniLink_Backend/login.html
- **Signup**: http://localhost:8080/UniLink_Backend/signup.html
- **Profile Page**: http://localhost:8080/UniLink_Backend/profile.html

## Step 5: Test the Profile Page

1. **First, create a user account**:
   - Go to http://localhost:8080/UniLink_Backend/signup.html
   - Fill in the signup form and create an account

2. **Login**:
   - Go to http://localhost:8080/UniLink_Backend/login.html
   - Login with your credentials

3. **View Profile**:
   - Navigate to http://localhost:8080/UniLink_Backend/profile.html
   - You should see all your user details displayed (not as text fields)

## Troubleshooting

### Database Connection Issues
- Check MySQL is running: `mysql -u root -p`
- Verify database exists: `SHOW DATABASES;`
- Check credentials in `src/main/java/util/DBConnection.java`

### Port Already in Use
- Change port in `pom.xml` (tomcat7-maven-plugin configuration)
- Or stop the process using port 8080

### 404 Errors
- Make sure you're accessing `/UniLink_Backend/` (with the context path)
- Check that the WAR file was built successfully

### Profile Page Shows "-" for all fields
- Make sure you're logged in (session must be active)
- Check browser console for JavaScript errors
- Verify `GetUserProfileServlet` is accessible

## Quick Test Commands

```bash
# Build project
mvn clean package

# Run with Tomcat
mvn tomcat7:run

# Check if port is in use (Windows)
netstat -ano | findstr :8080

# Check if port is in use (Linux/Mac)
lsof -i :8080
```

