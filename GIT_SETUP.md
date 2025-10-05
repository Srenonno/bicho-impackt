# 🔐 Git User Configuration for This Repository

## 📋 Problem
You're currently logged in as **azzeddineguppy** but need to push to **Srenonno/bicho-impackt** repository.

Error: `Permission denied` (403)

---

## ✅ Solution: Configure Different User for This Repo

### **Option 1: Quick Setup with Script**

Run this interactive script:

```bash
./setup-git-user.sh
```

It will ask for:
- **Username**: The GitHub username with access to Srenonno/bicho-impackt
- **Email**: The email associated with that GitHub account

---

### **Option 2: Manual Setup**

#### Step 1: Set Local Git Config (This Repo Only)

```bash
# Configure user for THIS repository only
git config --local user.name "Srenonno"
git config --local user.email "srenonno@example.com"

# Verify it worked
git config user.name
git config user.email
```

**Note:** Use `--local` to apply ONLY to this repo, not globally.

#### Step 2: Update Remote URL with Authentication

**For HTTPS (Recommended):**

```bash
# Remove current remote
git remote remove origin

# Add remote with your username
git remote add origin https://Srenonno@github.com/Srenonno/bicho-impackt.git

# Or if you're using a different user with access
git remote add origin https://YOUR_USERNAME@github.com/Srenonno/bicho-impackt.git
```

#### Step 3: Push with Authentication

```bash
git push -u origin main
```

**You'll be prompted for password - Use your Personal Access Token (PAT), NOT your password!**

---

## 🔑 GitHub Personal Access Token (Required)

Since GitHub disabled password authentication, you need a **Personal Access Token (PAT)**.

### Create a PAT:

1. Go to: https://github.com/settings/tokens
2. Click **"Generate new token"** → **"Generate new token (classic)"**
3. Give it a name: `PARAGON-Website-Deploy`
4. Select scopes:
   - ✅ `repo` (full control of private repositories)
5. Click **"Generate token"**
6. **COPY THE TOKEN** (you won't see it again!)

### Use the PAT:

When Git asks for password, paste your PAT instead.

```bash
Username: Srenonno
Password: [paste your PAT here, like: ghp_xxxxxxxxxxxxxxxxxxxx]
```

---

## 🔄 Alternative: Use SSH Instead

If you prefer SSH keys:

### Step 1: Generate SSH Key (if you don't have one)

```bash
ssh-keygen -t ed25519 -C "your_email@example.com" -f ~/.ssh/id_ed25519_srenonno
```

### Step 2: Add SSH Key to GitHub

```bash
# Copy the public key
cat ~/.ssh/id_ed25519_srenonno.pub

# Add it to GitHub: https://github.com/settings/keys
```

### Step 3: Update Remote to Use SSH

```bash
git remote set-url origin git@github.com:Srenonno/bicho-impackt.git
```

### Step 4: Configure SSH Config

Create/edit `~/.ssh/config`:

```
Host github.com-srenonno
    HostName github.com
    User git
    IdentityFile ~/.ssh/id_ed25519_srenonno
```

Update remote:
```bash
git remote set-url origin git@github.com-srenonno:Srenonno/bicho-impackt.git
```

---

## 🔍 Check Current Configuration

```bash
# Check user config
git config user.name
git config user.email

# Check remote URL
git remote -v

# Check global vs local config
git config --list --show-origin | grep user
```

---

## 📊 Configuration Hierarchy

Git uses this order (last one wins):
1. **System** (`/etc/gitconfig`) - affects all users
2. **Global** (`~/.gitconfig`) - affects all your repos
3. **Local** (`.git/config`) - **THIS REPO ONLY** ← We want this!

---

## 🎯 Quick Fix Commands

### Set User for This Repo Only:
```bash
git config --local user.name "Srenonno"
git config --local user.email "srenonno-email@example.com"
```

### Update Remote URL:
```bash
git remote set-url origin https://Srenonno@github.com/Srenonno/bicho-impackt.git
```

### Clear Cached Credentials:
```bash
# If Git is using cached wrong credentials
git credential-cache exit
# Or
git config --global --unset credential.helper
```

### Push with Token:
```bash
# It will prompt for username and PAT
git push -u origin main
```

---

## ⚠️ Important Notes

1. **Never commit your PAT** to the repository
2. **Use `--local`** to avoid affecting other repositories
3. **PAT expires** - you'll need to regenerate it periodically
4. **Keep your PAT secure** - treat it like a password
5. Your **global Git config** (`~/.gitconfig`) will remain unchanged

---

## 🧪 Test Your Setup

```bash
# 1. Check configuration
echo "User: $(git config user.name)"
echo "Email: $(git config user.email)"
echo "Remote: $(git remote get-url origin)"

# 2. Try to fetch (tests authentication without pushing)
git fetch origin

# 3. If fetch works, push
git push -u origin main
```

---

## 📝 Common Scenarios

### Scenario 1: You Own the Repository
**Username:** Your GitHub username  
**Email:** Your GitHub email  
**PAT:** Your Personal Access Token

### Scenario 2: You're a Collaborator
**Username:** Your GitHub username (must be added as collaborator)  
**Email:** Your GitHub email  
**PAT:** Your Personal Access Token  
**Note:** Repository owner must add you at: https://github.com/Srenonno/bicho-impackt/settings/access

### Scenario 3: Using Someone Else's Account (Not Recommended)
**Username:** Their GitHub username  
**Email:** Their GitHub email  
**PAT:** Their Personal Access Token  
**Note:** Better to be added as collaborator instead

---

## 🆘 Troubleshooting

### Error: "Permission denied"
- **Cause:** Wrong username or invalid PAT
- **Fix:** Check username in remote URL and regenerate PAT

### Error: "Authentication failed"
- **Cause:** Using password instead of PAT
- **Fix:** Use PAT when prompted for password

### Error: "Repository not found"
- **Cause:** Private repo and no access
- **Fix:** Ask owner to add you as collaborator

### Wrong user after configuration
- **Check:** `git config --list --show-origin | grep user`
- **Fix:** Make sure you used `--local` flag

---

## ✅ Recommended Approach

**For this PARAGON repository:**

1. **Configure local user:**
   ```bash
   git config --local user.name "Srenonno"
   git config --local user.email "srenonno@example.com"
   ```

2. **Update remote URL:**
   ```bash
   git remote set-url origin https://Srenonno@github.com/Srenonno/bicho-impackt.git
   ```

3. **Create PAT at:** https://github.com/settings/tokens

4. **Push and use PAT when prompted:**
   ```bash
   git push -u origin main
   ```

---

**Need help?** Run `./setup-git-user.sh` for interactive setup! 🚀

