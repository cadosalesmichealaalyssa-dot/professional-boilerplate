# Project Description

For this project, I created a backend REST API using Node.js, Express, TypeScript, TypeORM, and MySQL. I organized the project folders so that routes, middleware, and database files are separated, making the code clean and easy to work on.

# Features list
The application is built entirely with TypeScript and uses tsx for live reloading while coding. It uses TypeORM to connect easily with a MySQL database and Joi to check and validate incoming data and query parameters. For security, it includes features like Helmet, CORS, and rate limiting. It also has Winston set up for logging errors and server requests, plus a /health route that checks if the database is connected.

# Setup Instructions
Create a .env file in the main folder and add your database details:

PORT=3001
NODE_ENV=development
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=your_database_name

run the database migration
npm run migration:run
development server
npm run dev

# Environment Variables
PORT: The port the server runs on (port 3001).

NODE_ENV: Tells the app if it's in development or production mode.

DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME: Your local MySQL connection details.

# API Endpoints
GET /health: Checks if the server is running and tests the MySQL connection.

GET /api/users: Gets a list of users (supports pagination with page and limit).

GET /api/users/:id: Finds a specific user by their ID.

POST /api/users: Creates a new user.

PUT /api/users/:id: Updates an existing user.

DELETE /api/users/:id: Deletes a user.

# Running Migrations and Seeders
Run migrations: npm run migration:run

Undo last migration: npm run migration:revert

Run seeders: npm run seed

# Developer Reflection

Working on this project taught me a lot about structuring a backend app properly. Separating my routes, controllers, and database logic made it much easier to keep track of everything. I also hit a few roadblocks, like dealing with read-only Express objects, which I learned to fix using Object.assign. Overall, setting up things like error handling and logging made me feel like I was building a real, professional app instead of just a basic script.

1. What was the most challenging part of building this boilerplate? How did you overcome it?
Honestly, the trickiest part was dealing with those frustrating 404 errors on routes and figuring out why my validation middleware was throwing type errors. I ran into a wall trying to reassign values to Express objects like req.query and req.params because Express makes them read-only by default. I overcame it by learning how to use Object.assign(req.query, validatedData) instead of direct assignment, and double-checking how my routes were mounted in index.ts.

2. How does this boilerplate differ from your Midterm project? What specific improvements did you make?
My Midterm project was a lot more basic and thrown together, mostly focusing on getting a simple CRUD app working. This boilerplate is way more organized and professional. Instead of mixing everything together, I separated concerns into clean folders for routes, controllers, middleware, and entities, and added real production tools like Winston for logging, Joi for validation, and TypeORM migrations.

3. Why is centralized error handling better than try-catch in every controller?
Writing a try-catch block inside every single controller function gets super repetitive and clutters up the code. With a centralized error handler, any error or async crash just automatically bubbles up to one main middleware. It keeps the controllers clean and makes sure every error response across the whole API has the exact same JSON format.

4. How does request validation with Joi improve security and code quality?
Joi acts like a bouncer at the door for all incoming requests. Instead of letting bad data slip through and break my database or business logic, Joi checks everything beforehand—like making sure emails are valid and required fields exist. It keeps the code clean and stops garbage data from causing server crashes.

5. What's the difference between synchronize: true and migrations? Why are migrations essential for production?
synchronize: true is convenient when you're just starting out because TypeORM automatically updates your database tables whenever you change your entity files. But the catch is that it can easily drop tables or wipe out real data. Migrations are way safer for production because you write explicit migration files that track every database change step-by-step without risking data loss.

6. How does structured logging (Winston) help in production debugging compared to console.log?
console.log is fine for quick testing on your local machine, but once your app is running live, it doesn't give you timestamps, severity levels, or organized files. Winston formats everything properly (into info, warn, or error levels) and keeps logs structured, which makes tracking down weird bugs on a production server way less stressful.

7. If you had to add a new feature (e.g., Product CRUD), how would you use this boilerplate? What would you need to add?
Because the project is built with a modular structure, adding something like a Product CRUD follows a clear roadmap. I'd just need to create a new Product entity, write a migration for the database table, build the Joi validation schemas, write the controller and service logic, and hook up the new router in index.ts.

8. What additional features would you add to make this boilerplate even more production-ready?
To take it even further, I'd definitely want to add JWT user authentication and role-based permissions so endpoints can be properly secured. Setting up automated tests with Jest and Supertest, containerizing everything with Docker, and adding Swagger for API docs would also make it feel like a complete industry-grade boilerplate.

# Activity 10
1. Why is email verification important for security? What problems does it prevent?
- It prevents fake or spam bot sign-ups, typo-squatting/accidental registration under someone else's email address, and ensures that sensitive account recovery emails are only sent to a legitimate, verified inbox.
2. Explain the "always return success" pattern in forgot password. Why is it a security best practice?
- When POST /api/auth/forgot-password receives an email, it returns the same 200 OK message whether the email is in the database or not. This prevents attackers from probing the endpoint to discover which email addresses have accounts on your platform, protecting user privacy and blocking targeted phishing or credential-stuffing attacks.
3. What's the difference between a verification token and a reset token? Why do they have different expiration times?

- Verification token: Confirms ownership of an email address right after registration so isVerified can be set to true. 

- Reset token: Grants full authority to overwrite an existing account's password. It has a much shorter expiration window because an attacker who gains temporary access to an unlocked device or email inbox could otherwise take over the account if the link stayed valid for days.

4. Why do we use crypto.randomBytes(32) instead of Math.random() or Date.now() for token generation?
- Math.random() is a predictable pseudo-random number generator (PRNG) and Date.now() is based on the current timestamp—both can be guessed or brute-forced by an attacker who knows roughly when a request was made. crypto.randomBytes(32) uses a cryptographically secure pseudo-random number generator (CSPRNG) producing 256 bits of high-entropy randomness, making tokens practically impossible to predict or brute-force.

5. What happens if a user never verifies their email? How does your system handle this?
- If a user never verifies their email, isVerified remains false (0) in the database and AuthService.login blocks them from logging in (returning an error instructing them to verify their email first). If their initial verification token expires, they can request a fresh token using POST /api/auth/resend-verification without needing to re-register.

6. Explain why tokens are cleared after use. What security risk does this prevent?
- Setting verificationToken or resetPasswordToken (and their expiry fields) to null immediately after successful use enforces one-time use. This prevents replay attacks, where someone who intercepts the URL, views browser history, or accesses an old email later could reuse the same token to re-verify or reset the password again.

7. What is email enumeration and how does your implementation prevent it?
- Email enumeration is an attack where a malicious actor submits lists of email addresses to authentication endpoints and uses different error messages, status codes, or response times to determine which emails are registered. Our implementation prevents it on forgot-password by returning the exact same generic 200 OK success message regardless of whether the email exists in the database.

8. If you had to implement two-factor authentication (2FA) on top of this system, how would you approach it?

Add twoFactorEnabled (boolean) and twoFactorSecret (or OTP code + expiry) columns to the User entity.

During /login, after verifying email + password, if twoFactorEnabled is true, issue a short-lived temporary/pending token instead of a full session JWT.

Require the user to submit a 6-digit Time-based One-Time Password (TOTP via an authenticator app like Google Authenticator using speakeasy/otplib) or an email/SMS OTP to a /api/auth/verify-2fa endpoint before issuing the final JWT.

9. What are the trade-offs between using Ethereal (test service) vs. SendGrid (production service)?

Ethereal: Free, zero domain setup, captures emails in a fake web inbox so you never accidentally spam real users during development—but emails are never actually delivered to real inboxes, credentials expire/reset, and it cannot be used in production.

SendGrid: Delivers real emails at scale with high deliverability, analytics, webhooks, and SLA guarantees—but requires an account, API key management, domain authentication (SPF/DKIM/DMARC), billing tiers, and careful handling in dev/staging so test emails aren't sent to real addresses.

10. How would you handle a situation where a user's email provider marks your emails as spam?

Authenticate your sending domain: Configure SPF, DKIM, and DMARC DNS records so receiving mail servers can verify your server is authorized to send on behalf of your domain.

Improve email content & headers: Send both clean HTML and plain-text (text) versions, use a consistent, recognizable From address (e.g., noreply@yourdomain.com), and avoid spam-triggering phrasing or broken links.

Monitor reputation & fallback: Use a reputable transactional email provider (like SendGrid or AWS SES) with dedicated IPs/bounce handling, and give users a clear UI prompt to check their spam folder or trigger resend-verification.