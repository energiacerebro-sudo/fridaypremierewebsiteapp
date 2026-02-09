#!/bin/bash

# GitHub Setup Script for Friday Premiere
# Replace YOUR_TOKEN_HERE with your actual GitHub Personal Access Token

TOKEN="YOUR_TOKEN_HERE"

echo "🚀 Pushing Friday Premiere to GitHub..."
git push https://$TOKEN@github.com/fridaypremiere/fridaypremiereapp.git main

if [ $? -eq 0 ]; then
    echo "✅ Successfully pushed to GitHub!"
else
    echo "❌ Push failed - check token and repository"
fi
