# Uploading the projects to GitHub

## Recommended: one repository for the complete portfolio
1. Create a GitHub account if you do not already have one.
2. On GitHub, create a new empty repository named `siwes-web-development-portfolio`.
3. Extract this ZIP file and open a terminal in the extracted `siwes_webdev_portfolio` folder.
4. Run:

```bash
git init
git add .
git commit -m "Add SIWES web development project portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/siwes-web-development-portfolio.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. GitHub may ask you to authenticate through a browser.

## Updating the repository later
After editing files, run:

```bash
git add .
git commit -m "Describe the changes"
git push
```

## If Git says identity is unknown
Set your name and email (use the email associated with your GitHub account):

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

Never upload passwords, API keys, database credentials or private personal information. The PHP sample uses local development database settings; review `config.php` before publishing.
