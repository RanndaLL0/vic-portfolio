#!/bin/bash

echo "🎨 Configurando Portfólio de Arte..."
echo ""

# Backend
echo "📦 Instalando dependências do backend..."
cd backend
npm install

# Frontend
echo ""
echo "📦 Instalando dependências do frontend..."
cd ../frontend
npm install

echo ""
echo "✅ Instalação concluída!"
echo ""
echo "Para iniciar a aplicação:"
echo ""
echo "  Terminal 1 (Backend):"
echo "    cd backend && npm run dev"
echo ""
echo "  Terminal 2 (Frontend):"
echo "    cd frontend && npm run dev"
echo ""
echo "🌐 Acesse: http://localhost:3000"
echo ""
