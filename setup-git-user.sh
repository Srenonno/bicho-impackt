#!/bin/bash
# Setup different Git user for this repository only

echo "🔧 Configuring Git user for this repository..."
echo ""
echo "Current configuration:"
echo "  User: $(git config user.name)"
echo "  Email: $(git config user.email)"
echo ""

read -p "Enter the new Git username for this repo: " username
read -p "Enter the new Git email for this repo: " email

# Set local config (only for this repository)
git config --local user.name "Srenonno"
git config --local user.email "a.kabarousse@gmail.com"

echo ""
echo "✅ Updated local Git configuration:"
echo "  User: $(git config user.name)"
echo "  Email: $(git config user.email)"
echo ""
echo "✅ This configuration will ONLY apply to this repository."
echo ""
echo "📝 Note: You'll need to authenticate when pushing."
echo "   GitHub will ask for your Personal Access Token (PAT)"
echo ""

