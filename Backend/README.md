# 📚 Documentação do Backend - Lysia GDL
## O que já foi implementado

---

## 📁 Estrutura Atual

```
Backend/
│
├── main.py                       # Servidor FastAPI principal
├── requirements.txt              # Dependências Python
│
├── 📁 database/
│   └── lysia_gdl.db             # Banco de dados SQLite3
│
├── 📁 scripts/
│   └── init_database.py         # Script para criar o banco
│
└── 📁 src/
    ├── 📁 controllers/           # Controllers (1 por endpoint)
    │   ├── login_controller.py
    │   ├── register_controller.py
    │   └── usuarios_controller.py
    │
    ├── 📁 routes/                # Routes (1 por endpoint)
    │   ├── login_routes.py
    │   ├── register_routes.py
    │   └── usuarios_routes.py
    │
    └── 📁 services/
        └── auth_service.py      # Gerenciamento de usuários
```

---

## 🗄️ Banco de Dados

### Arquivo: `database/lysia_gdl.db`

**Tipo:** SQLite3

### Tabela: Usuario

| Coluna | Tipo | Descrição | Restrições |
|--------|------|-----------|------------|
| `Id` | INTEGER | ID único do usuário | PRIMARY KEY, AUTOINCREMENT |
| `Nome` | TEXT | Nome completo | NOT NULL |
| `Senha` | TEXT | Senha hasheada (SHA256) | NOT NULL |
| `Setor` | TEXT | Setor/Departamento | NOT NULL |
| `Email` | TEXT | Email do usuário | NOT NULL, UNIQUE |
| `CPF` | TEXT | CPF do usuário | NOT NULL, UNIQUE |
| `Data_Criacao` | TIMESTAMP | Data de criação | DEFAULT CURRENT_TIMESTAMP |

### Usuário Padrão Criado

- **Email:** admin@lysia.com
- **Senha:** admin123 (armazenada como hash SHA256)
- **Nome:** Admin Teste
- **Setor:** Administração
- **CPF:** 12345678900

---

## 🚀 Servidor FastAPI

### Arquivo: `main.py`

**Framework:** FastAPI 0.109.0  
**Servidor:** Uvicorn  
**Porta:** 8000

### Características

✅ **Documentação Automática (Swagger UI)**
- URL: http://localhost:8000/docs
- Interface interativa para testar endpoints
- Gerada automaticamente pelo FastAPI

✅ **Documentação ReDoc**
- URL: http://localhost:8000/redoc
- Documentação limpa e organizada

✅ **CORS Configurado**
- Permite requisições de: http://localhost:5173 (Vite)
- Permite requisições de: http://localhost:3000 (React)

✅ **Hot Reload**
- Servidor reinicia automaticamente ao modificar código

### Como Executar

```bash
cd Backend
python main.py
```

**Ou com Uvicorn diretamente:**
```bash
uvicorn main:app --reload --port 8000
```

### Saída do Servidor

```
======================================================================
  🏥 LYSIA GDL - BACKEND API (FASTAPI)
======================================================================

🚀 Servidor rodando em: http://localhost:8000
📍 API disponível em: http://localhost:8000/api
📚 Documentação Swagger: http://localhost:8000/docs
📖 Documentação ReDoc: http://localhost:8000/redoc

📡 Endpoints disponíveis:
   • GET  /health
   • GET  /api
   • POST /api/auth/login
   • POST /api/auth/register
   • GET  /api/usuarios/listar

📋 Credenciais padrão:
   Email: admin@lysia.com
   Senha: admin123

✅ CORS configurado para:
   • http://localhost:5173 (Vite)
   • http://localhost:3000 (React)

======================================================================
```

---

## 📡 API Endpoints

### Endpoints Globais

#### GET /health
**Descrição:** Health check do servidor

**Response:**
```json
{
  "status": "ok",
  "message": "Lysia GDL API está online",
  "version": "1.0.0"
}
```

#### GET /api
**Descrição:** Informações sobre a API

**Response:**
```json
{
  "name": "Lysia GDL API",
  "version": "1.0.0",
  "description": "API para sistema de gestão hospitalar",
  "documentation": {
    "swagger": "http://localhost:8000/docs",
    "redoc": "http://localhost:8000/redoc"
  },
  "endpoints": {
    "health": "GET /health",
    "info": "GET /api",
    "auth": {
      "login": "POST /api/auth/login",
      "register": "POST /api/auth/register"
    },
    "usuarios": {
      "listar": "GET /api/usuarios/listar"
    }
  }
}
```

---

## 🔐 Endpoints de Autenticação

### POST /api/auth/login

**Arquivo:** `src/routes/login_routes.py`  
**Controller:** `src/controllers/login_controller.py`

**Descrição:** Autentica um usuário com email e senha

**Request Body:**
```json
{
  "email": "admin@lysia.com",
  "senha": "admin123"
}
```

**Response (200 - Sucesso):**
```json
{
  "success": true,
  "usuario": {
    "id": 1,
    "nome": "Admin Teste",
    "email": "admin@lysia.com",
    "setor": "Administração"
  },
  "message": "Login realizado com sucesso"
}
```

**Response (401 - Erro):**
```json
{
  "detail": "Email ou senha incorretos"
}
```

**Validações Automáticas (Pydantic):**
- ✅ Email deve ter formato válido
- ✅ Senha não pode ser vazia

---

### POST /api/auth/register

**Arquivo:** `src/routes/register_routes.py`  
**Controller:** `src/controllers/register_controller.py`

**Descrição:** Cria um novo usuário no sistema

**Request Body:**
```json
{
  "nome": "João Silva",
  "email": "joao@lysia.com",
  "senha": "senha123",
  "setor": "Cirurgia",
  "cpf": "12345678900"
}
```

**Response (201 - Sucesso):**
```json
{
  "success": true,
  "message": "Usuário criado com sucesso",
  "id": 2
}
```

**Response (400 - Erro):**
```json
{
  "detail": "Email já cadastrado"
}
```

**Validações Automáticas (Pydantic):**
- ✅ Nome: mínimo 3 caracteres
- ✅ Email: formato válido
- ✅ Senha: mínimo 6 caracteres
- ✅ Setor: mínimo 2 caracteres
- ✅ CPF: exatamente 11 caracteres

---

## 👥 Endpoints de Usuários

### GET /api/usuarios/listar

**Arquivo:** `src/routes/usuarios_routes.py`  
**Controller:** `src/controllers/usuarios_controller.py`

**Descrição:** Lista todos os usuários cadastrados

**Response (200 - Sucesso):**
```json
{
  "success": true,
  "usuarios": [
    {
      "id": 1,
      "nome": "Admin Teste",
      "email": "admin@lysia.com",
      "setor": "Administração",
      "data_criacao": "2025-02-09 00:00:00"
    },
    {
      "id": 2,
      "nome": "João Silva",
      "email": "joao@lysia.com",
      "setor": "Cirurgia",
      "data_criacao": "2025-02-09 01:00:00"
    }
  ],
  "total": 2
}
```

**Informações Retornadas:**
- ✅ ID, Nome, Email, Setor, Data de Criação
- ❌ Senha (não retornada por segurança)
- ❌ CPF (não retornado por privacidade)

---

## 📜 Arquivo: `scripts/init_database.py`

### Propósito
Cria o banco de dados e a tabela Usuario com um usuário administrador padrão.

### Como Executar
```bash
cd Backend
python scripts/init_database.py
```

### O que faz:
1. ✅ Cria o diretório `database/` (se não existir)
2. ✅ Verifica se o banco já existe (pergunta antes de sobrescrever)
3. ✅ Cria o arquivo `lysia_gdl.db`
4. ✅ Cria a tabela `Usuario` com todas as colunas
5. ✅ Insere o usuário administrador padrão
6. ✅ Exibe a estrutura da tabela
7. ✅ Lista os usuários cadastrados

### Query SQL Executada

```sql
CREATE TABLE IF NOT EXISTS Usuario (
    Id INTEGER PRIMARY KEY AUTOINCREMENT,
    Nome TEXT NOT NULL,
    Senha TEXT NOT NULL,
    Setor TEXT NOT NULL,
    Email TEXT NOT NULL UNIQUE,
    CPF TEXT NOT NULL UNIQUE,
    Data_Criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```

---

## 📜 Arquivo: `src/services/auth_service.py`

### Propósito
Gerenciar todas as operações relacionadas aos usuários no banco de dados.

### Classe: `UsuarioManager`

#### Métodos Implementados

| Método | Descrição | Retorno |
|--------|-----------|---------|
| `autenticar(email, senha)` | Valida email e senha | Dict ou None |
| `criar_usuario(...)` | Cria novo usuário | Dict com success/message |
| `buscar_usuario_por_id(id)` | Busca por ID | Dict ou None |
| `buscar_usuario_por_email(email)` | Busca por email | Dict ou None |
| `listar_usuarios()` | Lista todos | List[Dict] |
| `atualizar_usuario(id, **kwargs)` | Atualiza dados | Dict com success/message |
| `deletar_usuario(id)` | Remove usuário | Dict com success/message |
| `verificar_banco()` | Verifica se DB existe | bool |

**Exemplo de uso:**
```python
from services.auth_service import usuario_manager

# Autenticar
usuario = usuario_manager.autenticar('admin@lysia.com', 'admin123')

# Criar usuário
resultado = usuario_manager.criar_usuario(
    nome='João Silva',
    senha='senha123',
    setor='Cirurgia',
    email='joao@lysia.com',
    cpf='98765432100'
)

# Listar todos
usuarios = usuario_manager.listar_usuarios()
```

---

## 🎨 Controllers (FastAPI)

### Arquivo: `src/controllers/login_controller.py`

**Características:**
- ✅ Usa **Pydantic Models** para validação automática
- ✅ `LoginRequest` - Valida dados de entrada
- ✅ `LoginResponse` - Define formato de saída
- ✅ Método `async` para performance

**Modelos Pydantic:**
```python
class LoginRequest(BaseModel):
    email: EmailStr  # Valida formato automaticamente
    senha: str

class LoginResponse(BaseModel):
    success: bool
    usuario: dict | None
    message: str
```

---

### Arquivo: `src/controllers/register_controller.py`

**Características:**
- ✅ Validação de campo com `Field()`
- ✅ `RegisterRequest` com validações de tamanho
- ✅ `RegisterResponse` com resultado

**Modelos Pydantic:**
```python
class RegisterRequest(BaseModel):
    nome: str = Field(..., min_length=3, max_length=100)
    email: EmailStr
    senha: str = Field(..., min_length=6)
    setor: str = Field(..., min_length=2, max_length=50)
    cpf: str = Field(..., min_length=11, max_length=11)
```

---

### Arquivo: `src/controllers/usuarios_controller.py`

**Características:**
- ✅ Modelo `Usuario` com campos específicos
- ✅ `UsuariosResponse` com lista tipada
- ✅ Conversão automática para modelos Pydantic

---

## 🛣️ Routes (FastAPI)

### Estrutura Modular

Cada endpoint tem seu próprio arquivo de rota:

| Arquivo | Endpoint | Método | Descrição |
|---------|----------|--------|-----------|
| `login_routes.py` | `/api/auth/login` | POST | Login |
| `register_routes.py` | `/api/auth/register` | POST | Registro |
| `usuarios_routes.py` | `/api/usuarios/listar` | GET | Listar usuários |

**Exemplo de rota:**
```python
from fastapi import APIRouter

login_router = APIRouter()

@login_router.post("/login", response_model=LoginResponse)
async def login(data: LoginRequest):
    response = await login_controller.login(data)
    if not response.success:
        raise HTTPException(status_code=401)
    return response
```

---

## 🔒 Segurança Implementada

### Hash de Senhas

**Algoritmo:** SHA256

```python
import hashlib

def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()
```

**Exemplo:**
```python
senha_original = "admin123"
senha_hash = hash_password(senha_original)
# Resultado: "240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9"
```

### Validações do FastAPI (Pydantic)

- ✅ **Validação automática** de tipos de dados
- ✅ **Formato de email** validado automaticamente
- ✅ **Tamanhos mínimos/máximos** de campos
- ✅ **Campos obrigatórios** com `...`
- ✅ **Mensagens de erro** claras e automáticas

### Validações no Banco

- ✅ **Email UNIQUE** - Não permite emails duplicados
- ✅ **CPF UNIQUE** - Não permite CPFs duplicados
- ✅ **NOT NULL** - Campos obrigatórios não podem ser vazios
- ✅ **Parametrização SQL** - Previne SQL Injection

---

## 🧪 Como Testar

### 1. Criar o Banco de Dados

```bash
cd Backend
python scripts/init_database.py
```

### 2. Iniciar o Servidor

```bash
python main.py
```

### 3. Testar no Swagger UI (Recomendado)

```
http://localhost:8000/docs
```

**Como testar login no Swagger:**
1. Abrir http://localhost:8000/docs
2. Clicar em `POST /api/auth/login`
3. Clicar em "Try it out"
4. Editar o JSON:
```json
{
  "email": "admin@lysia.com",
  "senha": "admin123"
}
```
5. Clicar em "Execute"
6. Ver resposta abaixo

### 4. Testar com cURL

```bash
# Login
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@lysia.com","senha":"admin123"}'

# Registrar
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nome":"João Silva",
    "email":"joao@lysia.com",
    "senha":"senha123",
    "setor":"Cirurgia",
    "cpf":"12345678900"
  }'

# Listar usuários
curl http://localhost:8000/api/usuarios/listar
```

### 5. Testar Direto no Python

```python
# Abrir Python no terminal
cd Backend
python

# No console Python:
from src.services.auth_service import usuario_manager

# Testar login
usuario = usuario_manager.autenticar('admin@lysia.com', 'admin123')
print(usuario)

# Listar todos
usuarios = usuario_manager.listar_usuarios()
print(f"Total: {len(usuarios)} usuários")
```

---

## 📦 Dependências

### Arquivo: `requirements.txt`

```txt
fastapi==0.109.0          # Framework web moderno
uvicorn[standard]==0.27.0 # Servidor ASGI
pydantic==2.5.3           # Validação de dados
python-dotenv==1.0.0      # Variáveis de ambiente
python-multipart==0.0.6   # Upload de arquivos
passlib[bcrypt]==1.7.4    # Hash de senhas (opcional)
```

### Instalação

```bash
cd Backend
pip install -r requirements.txt
```

**Tempo de instalação:** ~30 segundos  
**Tamanho total:** ~10 MB

---

## 🛠️ Manutenção do Banco

### Backup

```bash
# Criar backup
cp database/lysia_gdl.db database/backup_$(date +%Y%m%d).db

# Verificar backup
ls -lh database/
```

### Resetar Banco

```bash
# Deletar banco existente
rm database/lysia_gdl.db

# Recriar do zero
python scripts/init_database.py
```

### Consultar Banco Diretamente

```bash
# Abrir SQLite
sqlite3 database/lysia_gdl.db

# Comandos SQLite:
.tables                    # Listar tabelas
.schema Usuario           # Ver estrutura
SELECT * FROM Usuario;    # Ver todos os usuários
.quit                     # Sair
```

---

## 📊 Resumo do que está Pronto

### ✅ Implementado

**Banco de Dados:**
- ✅ SQLite3 com tabela Usuario
- ✅ Usuário administrador padrão
- ✅ Script de inicialização

**Backend FastAPI:**
- ✅ Servidor FastAPI na porta 8000
- ✅ CORS configurado
- ✅ Documentação automática (Swagger)
- ✅ Hot reload em desenvolvimento

**Endpoints:**
- ✅ POST /api/auth/login (Login)
- ✅ POST /api/auth/register (Registro)
- ✅ GET /api/usuarios/listar (Listar usuários)
- ✅ GET /health (Health check)
- ✅ GET /api (Info da API)

**Controllers (Pydantic):**
- ✅ LoginController com validação automática
- ✅ RegisterController com validação de campos
- ✅ UsuariosController com modelos tipados

**Routes (Modular):**
- ✅ login_routes.py
- ✅ register_routes.py
- ✅ usuarios_routes.py

**Services:**
- ✅ auth_service.py (CRUD completo)
- ✅ Hash de senhas
- ✅ Validações de segurança

---

## 🎯 Próximos Passos

1. ✅ Integrar com Frontend React
2. ⬜ Implementar JWT para autenticação
3. ⬜ Adicionar mais tabelas (Leitos, Pacientes, Alertas)
4. ⬜ Criar endpoints CRUD para outras entidades
5. ⬜ Adicionar testes automatizados
6. ⬜ Implementar logs de auditoria

---

## 🔗 Links Úteis

- **Swagger UI:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc
- **FastAPI Docs:** https://fastapi.tiangolo.com/
- **Pydantic Docs:** https://docs.pydantic.dev/

---

**Documentação atualizada em:** 09/02/2025  
**Versão:** 2.0  
**Framework:** FastAPI 0.109.0  
**Status:** Backend completo e funcional com documentação automática