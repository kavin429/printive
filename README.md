# Printive

Custom print store with one shared login form, cash-on-delivery checkout, internal courier tracking and admin management.

## Local setup

1. Start MySQL in XAMPP.
2. Import `database/printive.sql` (phpMyAdmin Import tab, or run `mysql -u root < database\printive.sql`). The schema creates an empty `printive` database — no users, categories, templates, products, orders or demo credentials are seeded.
3. Copy `.env.example` to `.env.local`. Set `SESSION_SECRET` and the initial admin values:
   - `ADMIN_EMAIL`
   - `ADMIN_PASSWORD`
   - `ADMIN_NAME` (optional)
4. Run `npm install` and `npm run dev`.
5. Open `http://localhost:3000/login` and sign in with the admin email/password from `.env.local`. The first successful admin login creates that admin account in MySQL; no setup page or second account form is shown.
6. After signing in, go to **Admin → Account** to change the admin details and reset the password. Once the admin exists, the env password is no longer used.
7. Create real store content in this order: **Admin → Categories**, **Admin → Templates**, then **Admin → Products**. Set a price on every template and product; those are the fixed prices used by the store and quote form.

Customers use the same login page. New customers register at `/register`. Admins are sent to `/admin`; customers stay on the store.

## How it works

- **One login:** a single form handles both roles and redirects admins to `/admin` and customers to `/`.
- **Theme:** the light/dark toggle lives in the global header and applies to every page, including admin. The choice is saved in the browser.
- **Layout:** the global header and footer wrap the whole app. Admin adds its sidebar and dashboard header inside that shared shell.
- **Store content:** admins create categories, templates and products from the dashboard. Store categories, homepage sections, templates and products all read from MySQL. Hidden items are kept but not shown to customers.
- **Fixed-price quotes:** the quote form uses the admin-set price of a product or template, multiplies it by quantity and puts the fixed total in the email request. Set `QUOTE_EMAIL` to choose the recipient; it falls back to `CONTACT.email`.
- **Checkout:** cart items are re-priced and stock-checked on the server; payment is Cash on Delivery only.
- **Tracking:** the admin sets the tracking number, order status and timeline events. Customers view the timeline at `/track` or in My Orders. No external courier API or payment gateway is used.

## Scripts

```bash
npm run dev
npm run lint
npm run build
```
