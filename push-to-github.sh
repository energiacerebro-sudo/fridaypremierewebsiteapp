#!/bin/bash

# GitHub Push Script for Friday Premiere
# This script will prompt for your token securely

echo "🚀 Friday Premiere - GitHub Push"
echo "================================"
echo ""
echo "Please enter your GitHub Personal Access Token:"
read -s TOKEN

echo ""
echo "Pushing to GitHub..."

git push https://$TOKEN@github.com/fridaypremiere/fridaypremiereapp.git main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Successfully pushed to GitHub!"
    echo "Repository: https://github.com/fridaypremiere/fridaypremiereapp"
else
    echo ""
    echo "❌ Push failed. Please check:"
    echo "  - Token has correct permissions (repo scope)"
    echo "  - Repository exists and is empty"
    echo "  - You have write access"
fi
