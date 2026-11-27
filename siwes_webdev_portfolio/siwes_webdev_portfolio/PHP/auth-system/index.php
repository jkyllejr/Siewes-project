<?php
session_start();
require __DIR__ . '/config.php';
$message = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $email = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
  $password = $_POST['password'] ?? '';
  if (!$email || $password === '') $message = 'Enter a valid email and password.';
  else {
    $stmt = $pdo->prepare('SELECT id, name, email, password_hash FROM users WHERE email = ?');
    $stmt->execute([$email]); $user = $stmt->fetch();
    if ($user && password_verify($password, $user['password_hash'])) {
      session_regenerate_id(true); $_SESSION['user_id'] = $user['id']; $_SESSION['user_name'] = $user['name'];
      header('Location: dashboard.php'); exit;
    }
    $message = 'Incorrect email or password.';
  }
}
?>
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Login</title><link rel="stylesheet" href="style.css"></head><body><main><h1>Sign in</h1>
<?php if ($message): ?><p class="error"><?= htmlspecialchars($message) ?></p><?php endif; ?>
<form method="post"><label>Email</label><input type="email" name="email" required><label>Password</label><input type="password" name="password" required><button>Log in</button></form><p><a href="register.php">Create an account</a></p></main></body></html>
