"""
Rota de Login - FastAPI
Define o endpoint POST /api/auth/login
"""

from fastapi import APIRouter, HTTPException, status
import sys
import os

# Adicionar diretório src ao path
sys.path.append(os.path.join(os.path.dirname(__file__), '..'))

from controllers.login_controller import login_controller, LoginRequest, LoginResponse

# Criar router para login
login_router = APIRouter()

@login_router.post(
    "/login",
    response_model=LoginResponse,
    summary="Login de usuário",
    description="Autentica um usuário com email e senha",
    tags=["Autenticação"]
)
async def login(data: LoginRequest):
    """
    **Login de Usuário**
    
    Autentica um usuário no sistema.
    
    **Parâmetros:**
    - **email**: Email do usuário (formato válido)
    - **senha**: Senha do usuário
    
    **Retorna:**
    - Dados do usuário se autenticado com sucesso
    - Erro 401 se credenciais inválidas
    
    **Exemplo de requisição:**
    ```json
    {
        "email": "admin@lysia.com",
        "senha": "admin123"
    }
    ```
    
    **Exemplo de resposta (sucesso):**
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
    """
    response = await login_controller.login(data)
    
    # Se login falhou, retornar erro 401
    if not response.success:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=response.message
        )
    
    return response