#!/bin/bash

# Create backup directory with timestamp
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="backup_${TIMESTAMP}"

echo "Creating backup: ${BACKUP_DIR}"
mkdir -p "${BACKUP_DIR}"

# Copy all source files
cp -r src "${BACKUP_DIR}/"
cp -r public "${BACKUP_DIR}/"
cp -r generated "${BACKUP_DIR}/"

# Copy configuration files
cp package.json "${BACKUP_DIR}/"
cp astro.config.mjs "${BACKUP_DIR}/"
cp tsconfig.json "${BACKUP_DIR}/"
cp tailwind.config.js "${BACKUP_DIR}/" 2>/dev/null || true
cp components.json "${BACKUP_DIR}/"
cp wrangler.jsonc "${BACKUP_DIR}/"
cp webflow.json "${BACKUP_DIR}/"
cp .env "${BACKUP_DIR}/" 2>/dev/null || true

# Create a zip archive
zip -r "${BACKUP_DIR}.zip" "${BACKUP_DIR}" > /dev/null 2>&1

echo "✅ Backup created successfully!"
echo "📁 Folder: ${BACKUP_DIR}"
echo "📦 Archive: ${BACKUP_DIR}.zip"
echo ""
echo "File sizes:"
du -sh "${BACKUP_DIR}"
du -sh "${BACKUP_DIR}.zip"

