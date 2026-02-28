# 🎨 Portfólio de Arte

Uma aplicação web completa para exibição de portfólio de artes, inspirada no Pinterest, com funcionalidade de criação de álbuns.

## 📸 Funcionalidades

- ✅ **Galeria Masonry** - Layout estilo Pinterest com cards de diferentes tamanhos
- ✅ **Upload de Artes** - Arrastar e soltar ou selecionar imagens
- ✅ **Álbuns** - Criar coleções organizadas de obras
- ✅ **Busca e Tags** - Filtrar artes por título, descrição ou tags
- ✅ **Visualização Rápida** - Modal para ver detalhes da arte
- ✅ **Painel Admin** - Gerenciar todas as artes e álbuns
- ✅ **Responsivo** - Funciona em desktop e mobile

## 🛠️ Tecnologias

### Backend
- **Node.js** + **Express** - Servidor REST API
- **SQLite** (better-sqlite3) - Banco de dados leve
- **Multer** - Upload de arquivos

### Frontend
- **React 18** + **Vite** - Interface rápida e moderna
- **Chakra UI** - Componentes estilizados
- **React Icons** - Ícones
- **Framer Motion** - Animações
- **React Masonry CSS** - Layout estilo Pinterest
- **React Router** - Navegação SPA

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ instalado
- npm ou yarn

### Instalação

1. **Clone o projeto** (se aplicável)

2. **Instale as dependências do backend:**
```bash
cd backend
npm install
```

3. **Instale as dependências do frontend:**
```bash
cd frontend
npm install
```

### Executando

1. **Inicie o backend** (em um terminal):
```bash
cd backend
npm run dev
```
O servidor estará em: http://localhost:3001

2. **Inicie o frontend** (em outro terminal):
```bash
cd frontend
npm run dev
```
A aplicação estará em: http://localhost:3000

## 📁 Estrutura do Projeto

```
vic_projeto/
├── backend/
│   ├── src/
│   │   ├── database/
│   │   │   └── init.js       # Configuração SQLite
│   │   ├── routes/
│   │   │   ├── arts.js       # Rotas de artes
│   │   │   └── albums.js     # Rotas de álbuns
│   │   └── index.js          # Servidor Express
│   ├── uploads/              # Imagens enviadas
│   ├── data/                 # Banco SQLite
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── ArtCard.jsx
    │   │   ├── AlbumCard.jsx
    │   │   ├── MasonryGrid.jsx
    │   │   ├── ImageUploader.jsx
    │   │   └── AddToAlbumModal.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Albums.jsx
    │   │   ├── AlbumDetail.jsx
    │   │   ├── ArtDetail.jsx
    │   │   ├── Upload.jsx
    │   │   └── Admin.jsx
    │   ├── hooks/
    │   │   └── useData.js
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── theme.js
    │   └── main.jsx
    ├── public/
    └── package.json
```

## 🔌 API Endpoints

### Artes
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/arts` | Lista todas as artes |
| GET | `/api/arts/:id` | Obtém uma arte |
| POST | `/api/arts` | Cria nova arte (multipart) |
| PUT | `/api/arts/:id` | Atualiza arte |
| DELETE | `/api/arts/:id` | Remove arte |

### Álbuns
| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/albums` | Lista todos os álbuns |
| GET | `/api/albums/:id` | Obtém álbum com artes |
| POST | `/api/albums` | Cria novo álbum |
| PUT | `/api/albums/:id` | Atualiza álbum |
| DELETE | `/api/albums/:id` | Remove álbum |
| POST | `/api/albums/:id/arts` | Adiciona arte ao álbum |
| DELETE | `/api/albums/:id/arts/:artId` | Remove arte do álbum |

## 🎨 Cores do Tema

O tema é baseado em tons de rosa/pink inspirados no Pinterest:

- **Brand 500**: `#ec4899` (rosa principal)
- **Brand 600**: `#db2777` (rosa escuro)
- **Pinterest Red**: `#E60023`

## 📝 Próximos Passos (Sugestões)

- [ ] Autenticação de usuário
- [ ] Múltiplos artistas
- [ ] Comentários nas artes
- [ ] Likes/Favoritos
- [ ] Compartilhamento em redes sociais
- [ ] Ordenação e filtros avançados
- [ ] Marca d'água nas imagens
- [ ] Otimização de imagens (thumbnails)

## 📄 Licença

Este projeto é privado para uso da artista.

---

Feito com 💜 para artistas
