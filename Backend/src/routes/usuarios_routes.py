"""
Rota de Usuários - FastAPI
Define o endpoint GET /api/usuarios/listar
"""

from fastapi import APIRouter, HTTPException, status
import sys
import os

# Adicionar diretório src ao path
sys.path.append(os.path.join(os.path.dirname(__file__), '..'))

from controllers.usuarios_controller import usuarios_controller, UsuariosResponse

# Criar router para usuários
usuarios_router = APIRouter()

@usuarios_router.get(
    "/listar",
    response_model=UsuariosResponse,
    summary="Listar usuários",
    description="Lista todos os usuários cadastrados no sistema",
    tags=["Usuários"]
)
async def listar_usuarios():
    """
    **Listar Todos os Usuários**
    
    Retorna uma lista de todos os usuários cadastrados no sistema.
    
    **Informações retornadas para cada usuário:**
    - **id**: ID único do usuário
    - **nome**: Nome completo
    - **email**: Email
    - **setor**: Setor/Departamento
    - **data_criacao**: Data e hora de criação do usuário
    
    **Observações:**
    - Senhas não são retornadas (segurança)
    - CPF não é retornado (privacidade)
    - Lista ordenada por nome
    
    **Exemplo de resposta:**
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
    
    **Uso típico:**
    - Tela de administração de usuários
    - Dashboard de gestão
    - Relatórios
    """
    response = await usuarios_controller.listar()
    
    # Se houve erro ao listar, retornar erro 500
    if not response.success:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=response.error or "Erro ao listar usuários"
        )
    
    return response