<?php
session_start();
if (!isset($_SESSION['user_id'])) { header('Location: index.php'); exit; }
?>
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Dashboard</title><link rel="stylesheet" href="style.css"></head><body><main><h1>Welcome, <?= htmlspecialchars($_SESSION['user_name']) ?>!</h1><p>You are signed in.</p><a href="logout.php">Log out</a></main></body></html>
