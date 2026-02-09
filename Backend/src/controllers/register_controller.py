"""
Controller de Registro - FastAPI
Gerencia a criação de novos usuários
"""

import sys
import os
from pydantic import BaseModel, EmailStr, Field

# Adicionar diretório src ao path
sys.path.append(os.path.join(os.path.dirname(__file__), '..'))

from services.auth_service import usuario_manager

# ============================================
# MODELOS PYDANTIC
# ============================================

class RegisterRequest(BaseModel):
    """Modelo para requisição de registro"""
    nome: str = Field(..., min_length=3, max_length=100)
    email: EmailStr
    senha: str = Field(..., min_length=6)
    setor: str = Field(..., min_length=2, max_length=50)
    cpf: str = Field(..., min_length=11, max_length=11)
    
    class Config:
        json_schema_extra = {
            "example": {
                "nome": "João Silva",
                "email": "joao@lysia.com",
                "senha": "senha123",
                "setor": "Cirurgia",
                "cpf": "12345678900"
            }
        }

class RegisterResponse(BaseModel):
    """Modelo para resposta de registro"""
    success: bool
    message: str
    id: int | None = None

# ============================================
# CONTROLLER
# ============================================

class RegisterController:
    """Controller para endpoint de registro"""
    
    @staticmethod
    async def register(data: RegisterRequest) -> RegisterResponse:
        """
        POST /api/auth/register
        Cria um novo usuário no sistema
        
        Args:
            data: Dados do novo usuário
            
        Returns:
            RegisterResponse com sucesso/erro
        """
        try:
            # Validar CPF (só dígitos)
            if not data.cpf.isdigit():
                return RegisterResponse(
                    success=False,
                    message="CPF deve conter apenas números"
                )
            
            # Criar usuário no banco de dados
            resultado = usuario_manager.criar_usuario(
                nome=data.nome,
                senha=data.senha,
                setor=data.setor,
                email=data.email,
                cpf=data.cpf
            )
            
            if resultado['success']:
                print(f"✅ Usuário criado: {data.email}")
                return RegisterResponse(
                    success=True,
                    message=resultado['message'],
                    id=resultado.get('id')
                )
            else:
                print(f"❌ Erro ao criar usuário: {resultado['message']}")
                return RegisterResponse(
                    success=False,
                    message=resultado['message']
                )
                
        except Exception as e:
            print(f"🚨 Erro ao criar usuário: {str(e)}")
            return RegisterResponse(
                success=False,
                message="Erro interno do servidor"
            )

# Exportar instância
register_controller = RegisterController()