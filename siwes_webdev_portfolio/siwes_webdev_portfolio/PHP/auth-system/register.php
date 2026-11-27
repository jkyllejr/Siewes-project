<?php
require __DIR__ . '/config.php';
$message = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $name = trim($_POST['name'] ?? ''); $email = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL); $password = $_POST['password'] ?? '';
  if ($name === '' || !$email || strlen($password) < 8) $message = 'Enter a name, valid email and password of at least 8 characters.';
  else {
    try { $stmt = $pdo->prepare('INSERT INTO users (name,email,password_hash) VALUES (?,?,?)'); $stmt->execute([$name,$email,password_hash($password,PASSWORD_DEFAULT)]); header('Location: index.php'); exit; }
    catch (PDOException $e) { $message = 'Could not register. That email may already be in use.'; }
  }
}
?>
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Register</title><link rel="stylesheet" href="style.css"></head><body><main><h1>Create account</h1>
<?php if ($message): ?><p class="error"><?= htmlspecialchars($message) ?></p><?php endif; ?>
<form method="post"><label>Name</label><input name="name" required maxlength="100"><label>Email</label><input type="email" name="email" required><label>Password (minimum 8 characters)</label><input type="password" name="password" minlength="8" required><button>Register</button></form><p><a href="index.php">Back to login</a></p></main></body></html>
