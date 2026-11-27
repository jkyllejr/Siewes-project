# PHP User Registration and Login System

## Requirements
- PHP 8+
- MySQL or MariaDB
- XAMPP, WAMP, MAMP, or another PHP/MySQL local server

## Setup with XAMPP
1. Copy `auth-system` into XAMPP's `htdocs` directory.
2. Start Apache and MySQL.
3. Open phpMyAdmin and import `database.sql`.
4. Check database username/password in `config.php`.
5. Visit `http://localhost/auth-system/register.php`.
6. Register, log in, view the dashboard, then log out.

Passwords are stored using PHP's `password_hash()` and checked with `password_verify()`. This is a learning starter, not a production-ready authentication service; production apps also need CSRF protection, rate limiting, HTTPS, secure deployment configuration and additional validation.
