"""
Servidor Backend - Lysia GDL
FastAPI + SQLite3

Arquivo principal: main.py
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import sys
import os

# Adicionar diretório src ao path
sys.path.append(os.path.join(os.path.dirname(__file__), 'src'))

# Importar routers (rotas separadas)
from src.routes.login_routes import login_router
from src.routes.register_routes import register_router
from src.routes.usuarios_routes import usuarios_router

# ============================================
# CRIAR APLICAÇÃO FASTAPI
# ============================================

app = FastAPI(
    title="Lysia GDL API",
    description="API para sistema de gestão hospitalar",
    version="1.0.0",
    docs_url="/docs",  # Swagger UI
    redoc_url="/redoc"  # ReDoc
)

# ============================================
# CONFIGURAR CORS
# ============================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",  # Vite
        "http://localhost:3000",  # React
    ],
    allow_credentials=True,
    allow_methods=["*"],  # Permitir todos os métodos (GET, POST, etc)
    allow_headers=["*"],  # Permitir todos os headers
)

# ============================================
# REGISTRAR ROTAS
# ============================================

# Rotas de autenticação
app.include_router(login_router, prefix="/api/auth", tags=["Autenticação"])
app.include_router(register_router, prefix="/api/auth", tags=["Autenticação"])

# Rotas de usuários
app.include_router(usuarios_router, prefix="/api/usuarios", tags=["Usuários"])

# ============================================
# ROTAS GLOBAIS
# ============================================

@app.get("/", tags=["Root"])
async def root():
    """
    **Rota Raiz da API**
    
    Retorna informações básicas sobre a API.
    """
    return {
        "message": "Bem-vindo à API Lysia GDL",
        "version": "1.0.0",
        "docs": "/docs",
        "redoc": "/redoc"
    }

@app.get("/health", tags=["Health"])
async def health():
    """
    **Health Check**
    
    Verifica se o servidor está rodando e funcionando corretamente.
    """
    return {
        "status": "ok",
        "message": "Lysia GDL API está online",
        "version": "1.0.0"
    }

@app.get("/api", tags=["Info"])
async def api_info():
    """
    **Informações da API**
    
    Retorna informações detalhadas sobre os endpoints disponíveis.
    """
    return {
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

# ============================================
# ROTA DE TESTE (OPCIONAL)
# ============================================

@app.get("/api/auth/test", tags=["Testes"])
async def test_auth():
    """
    **Teste de Autenticação**
    
    Endpoint de teste para verificar se as rotas de autenticação estão funcionando.
    """
    return {
        "success": True,
        "message": "Rotas de autenticação estão funcionando!",
        "endpoints": {
            "login": "POST /api/auth/login",
            "register": "POST /api/auth/register"
        }
    }

# ============================================
# INICIAR SERVIDOR
# ============================================

if __name__ == "__main__":
    import uvicorn
    
    print("=" * 70)
    print("  🏥 LYSIA GDL - BACKEND API (FASTAPI)")
    print("=" * 70)
    print(f"\n🚀 Servidor rodando em: http://localhost:8000")
    print(f"📍 API disponível em: http://localhost:8000/api")
    print(f"📚 Documentação Swagger: http://localhost:8000/docs")
    print(f"📖 Documentação ReDoc: http://localhost:8000/redoc")
    print()
    print("📡 Endpoints disponíveis:")
    print("   • GET  /health")
    print("   • GET  /api")
    print("   • POST /api/auth/login")
    print("   • POST /api/auth/register")
    print("   • GET  /api/usuarios/listar")
    print()
    print(f"📋 Credenciais padrão:")
    print(f"   Email: admin@lysia.com")
    print(f"   Senha: admin123")
    print()
    print(f"✅ CORS configurado para:")
    print(f"   • http://localhost:5173 (Vite)")
    print(f"   • http://localhost:3000 (React)")
    print()
    print("=" * 70)
    print()
    
    # Rodar servidor com Uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True  # Hot reload em desenvolvimento
    )