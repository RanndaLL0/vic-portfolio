#!/bin/bash
# Script de build para Render

echo "📦 Instalando dependências do backend..."
cd backend
npm install

echo "📦 Instalando dependências do frontend..."
cd ../frontend
npm install

echo "🔨 Gerando build do frontend..."
npm run build

echo "✅ Build concluído!"
