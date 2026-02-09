"""
Rota de Registro - FastAPI
Define o endpoint POST /api/auth/register
"""

from fastapi import APIRouter, HTTPException, status
import sys
import os

# Adicionar diretório src ao path
sys.path.append(os.path.join(os.path.dirname(__file__), '..'))

from controllers.register_controller import register_controller, RegisterRequest, RegisterResponse

# Criar router para registro
register_router = APIRouter()

@register_router.post(
    "/register",
    response_model=RegisterResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Registrar novo usuário",
    description="Cria um novo usuário no sistema",
    tags=["Autenticação"]
)
async def register(data: RegisterRequest):
    """
    **Registrar Novo Usuário**
    
    Cria um novo usuário no sistema.
    
    **Parâmetros:**
    - **nome**: Nome completo (mínimo 3 caracteres)
    - **email**: Email válido e único
    - **senha**: Senha (mínimo 6 caracteres)
    - **setor**: Setor/Departamento
    - **cpf**: CPF com 11 dígitos (apenas números)
    
    **Validações:**
    - Email deve ser único
    - CPF deve ser único e conter 11 dígitos
    - Senha deve ter no mínimo 6 caracteres
    - Nome deve ter no mínimo 3 caracteres
    
    **Exemplo de requisição:**
    ```json
    {
        "nome": "João Silva",
        "email": "joao@lysia.com",
        "senha": "senha123",
        "setor": "Cirurgia",
        "cpf": "12345678900"
    }
    ```
    
    **Exemplo de resposta (sucesso):**
    ```json
    {
        "success": true,
        "message": "Usuário criado com sucesso",
        "id": 2
    }
    ```
    
    **Possíveis erros:**
    - 400: Email ou CPF já cadastrado
    - 400: Dados inválidos (formato, tamanho, etc)
    """
    response = await register_controller.register(data)
    
    # Se criação falhou, retornar erro 400
    if not response.success:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=response.message
        )
    
    return response