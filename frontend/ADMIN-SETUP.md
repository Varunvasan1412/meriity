# Admin panel and API: setup (Laravel)

Everything runs on the same Hostinger shared hosting, on demo.meriity.com, with no extra domain or subdomain:

| What | Where | Code |
|---|---|---|
| Website | `demo.meriity.com/` | `frontend/`: Next.js static export (`out/`) |
| API | `demo.meriity.com/api/` | `backend-laravel/`: Laravel 12 + MySQL |
| Admin panel | `demo.meriity.com/admin/` | `frontend/src/components/admin/AdminApp.tsx` (React) |

How the pieces sit on the server:

```
domains/demo.meriity.com/
├── meriity-api/        ← backend-laravel (app, vendor, .env, storage, uploaded CVs). Outside the website.
└── public_html/        ← the Next.js build (out/)
    └── api/index.php   ← a small loader (from frontend/public/api) that hands every /api request to meriity-api
```

The `.env` file, the database password and the CVs never sit inside `public_html`, so the web can't reach them and uploading a new site build can't touch them.
(The old Node backend in `backend/` and the plain PHP API in `backend-php/` are no longer used.)

## One-time setup

### 1. In hPanel

- **PHP version:** go to Advanced → PHP Configuration and pick **PHP 8.3** (Laravel 12 needs 8.2 or newer).
  - On the same screen, make sure `upload_max_filesize` and `post_max_size` are at least 10M, so CVs up to 8 MB can upload.
- **Database:** go to Databases → MySQL Databases and create a database and a user. Note the database name, the user name and the password.
- **SSH:** go to Advanced → SSH Access, enable it, and note the command it shows (port 65002).

### 2. Put the Laravel app on the server

Upload the `backend-laravel` folder as `domains/demo.meriity.com/meriity-api`. Either:

- `git clone` your repository over SSH and copy `backend-laravel` into place, or
- zip `backend-laravel`, upload the zip with File Manager into `domains/demo.meriity.com/`, extract it, and rename the folder to `meriity-api`.

### 3. Install it over SSH

```bash
cd ~/domains/demo.meriity.com/meriity-api
composer install --no-dev --optimize-autoloader   # if Hostinger has two versions, use: composer2 install …
cp .env.example .env
nano .env                                          # fill in DB_DATABASE, DB_USERNAME, DB_PASSWORD and MERIITY_SETUP_KEY
php artisan key:generate
php artisan migrate --force                        # creates the tables
php artisan config:cache
php artisan route:cache
```

For `MERIITY_SETUP_KEY`, use a long random phrase. It's needed once, in step 5.

### 4. Upload the website as usual

Run `npm run build` in `frontend` and upload the contents of `out/` to `public_html`. The upload now includes `api/index.php` and `api/.htaccess`.
Don't set `NEXT_PUBLIC_API_URL` for this build. The live site always uses its own `/api`.

Then open `https://demo.meriity.com/api/health`. It should show `"db":"up"`.

### 5. Create your admin account

Open `https://demo.meriity.com/admin`. The first visit shows a setup form:

- Enter the setup key, your name, your email and a password (at least 10 characters).
- You're signed in straight away.

After that, clear `MERIITY_SETUP_KEY=` in `.env` and run `php artisan config:cache`. Setup only ever works while no admin exists anyway.

### 6. Test every form on the live site

Send one entry through each of these and check it appears in the admin panel:

- the contact form on any page;
- Careers › Apply (with a CV) and the talent network form;
- a guide download;
- the Growth Notes sign-up.

## Updating the API later

Easiest: upload the new `meriity-api.zip` to `domains/demo.meriity.com/` and run the same installer again. It keeps your `.env`, the database and the CVs, installs any new packages, runs new migrations and refreshes the caches:

```bash
cd ~/domains/demo.meriity.com && unzip -o meriity-api.zip -d meriity-api && bash meriity-api/deploy/install.sh
```

Website updates are the same as before: build, then upload `out/` to `public_html`.
Don't delete `meriity-api/storage`, because the uploaded CVs are in `storage/app/private/cvs`.

## What the admin panel does

- **Dashboard:** what came in over the last 14 days, new items waiting, where enquiries come from, and the hiring pipeline. It only shows what your role can see.
- **Enquiries, Applications, Guide requests and Subscribers.** Each has:
  - search, status filters, a filter by form, role or guide, paging and **Export CSV**;
  - a detail panel with status, an internal note, reply by email, CV open/download (applications) and delete.
- **Team & roles:**
  - Add people with a temporary password; they choose their own when they first sign in.
  - Change roles, switch accounts off or on, reset a password (optionally also turning off their two-step sign-in), or remove someone.
- **Activity:** every sign-in, failed sign-in, change, deletion, export and CV opened, with who, when and from which IP address.
- **Security** (everyone): change your password, turn on two-step sign-in (scan the QR code with an authenticator app; you get 8 one-time recovery codes), and sign out every other session.

### Roles

| Role | Can do |
|---|---|
| **Owner** | Everything, including managing other owners. Whoever set the panel up is the first owner. |
| **Admin** | All inboxes (view, update, delete, export, CVs), manage the team except owners, see activity. |
| **Editor** | Work every inbox (update status and notes, export, open CVs). No deleting, no team. |
| **Recruiter** | Applications only, including CVs. |
| **Viewer** | Read-only: sees the inboxes, changes nothing, no CVs or exports. |

The API enforces every rule, so hiding a button is never the only protection. There is always at least one active owner, and nobody can change their own role or switch themselves off.

### Security in place

- **Passwords:** 12+ characters with upper and lower case, a number and a symbol, and checked against known data breaches. Stored with bcrypt.
- **Lockout:** 5 wrong passwords lock an account for 15 minutes. Sign-in is also rate-limited per IP address.
- **Two-step sign-in:** optional per person, with authenticator-app codes. Each code works once; recovery codes cover a lost phone.
- **Sessions:**
  - You're signed out after 2 hours idle, and after 12 hours whatever happens.
  - The cookie is HTTP-only, HTTPS-only, SameSite=Strict, and only sent to `/api`.
  - Changing a password, a role or an account's status signs that person out everywhere.
- **Requests:**
  - Every change needs a header other sites can't send, and must come from this site.
  - The admin panel is also rate-limited, so a stolen session can't scrape everything at once.
- **Headers:**
  - On API responses: no framing, no sniffing, HSTS, and a strict content policy on JSON.
  - On the site: no framing of `/admin`, and `/admin` is never indexed or cached.
- **Forms:**
  - Checked in the browser and again on the server with the same rules.
  - Hidden spam trap and per-IP rate limits on every form.
  - CVs are checked by type and size, stored privately under random names, and only downloadable by roles allowed to see them.

## Working on it locally (optional)

```bash
cd backend-laravel
composer install
cp .env.example .env
# in .env:
#   APP_ENV=local, APP_DEBUG=true
#   DB_CONNECTION=sqlite (delete the other DB_ lines)
#   SESSION_PATH=/, SESSION_SECURE_COOKIE=false
#   CORS_ORIGINS=http://localhost:3002, MERIITY_SETUP_KEY=dev
php artisan key:generate
php artisan migrate        # answer yes to creating database/database.sqlite
php artisan serve          # http://localhost:8000
```

Then, in `frontend/.env.local`, set `NEXT_PUBLIC_API_URL=http://localhost:8000` (no `/api`; it currently says `localhost:5000`) and open `http://localhost:3002/admin`.
That setting is only used while the site runs on localhost.
