<?php
$host = 'localhost';
$dbname = 'siwes_auth';
$username = 'root';
$password = ''; // Set your local MySQL password here.
$dsn = "mysql:host=$host;dbname=$dbname;charset=utf8mb4";
$options = [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC];
try { $pdo = new PDO($dsn, $username, $password, $options); }
catch (PDOException $e) { http_response_code(500); exit('Database connection failed. Check config.php and MySQL.'); }
