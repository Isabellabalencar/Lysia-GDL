"""
Controller de Login - FastAPI
Gerencia a autenticação de usuários
"""

import sys
import os
from pydantic import BaseModel, EmailStr

# Adicionar diretório src ao path
sys.path.append(os.path.join(os.path.dirname(__file__), '..'))

from services.auth_service import usuario_manager

# ============================================
# MODELOS PYDANTIC (VALIDAÇÃO AUTOMÁTICA)
# ============================================

class LoginRequest(BaseModel):
    """Modelo para requisição de login"""
    email: EmailStr  # Valida formato de email automaticamente
    senha: str
    
    class Config:
        json_schema_extra = {
            "example": {
                "email": "admin@lysia.com",
                "senha": "admin123"
            }
        }

class LoginResponse(BaseModel):
    """Modelo para resposta de login"""
    success: bool
    usuario: dict | None = None
    message: str

# ============================================
# CONTROLLER
# ============================================

class LoginController:
    """Controller para endpoint de login"""
    
    @staticmethod
    async def login(data: LoginRequest) -> LoginResponse:
        """
        POST /api/auth/login
        Autentica um usuário com email e senha
        
        Args:
            data: Dados de login (email e senha)
            
        Returns:
            LoginResponse com sucesso/erro
        """
        try:
            # Validar senha não vazia
            if not data.senha or len(data.senha) == 0:
                return LoginResponse(
                    success=False,
                    message="Senha é obrigatória"
                )
            
            # Autenticar usuário no banco de dados
            usuario = usuario_manager.autenticar(data.email, data.senha)
            
            if usuario:
                # Login bem-sucedido
                usuario_safe = {
                    'id': usuario['id'],
                    'nome': usuario['nome'],
                    'email': usuario['email'],
                    'setor': usuario['setor']
                }
                
                print(f"✅ Login bem-sucedido: {usuario['email']}")
                
                return LoginResponse(
                    success=True,
                    usuario=usuario_safe,
                    message="Login realizado com sucesso"
                )
            else:
                # Credenciais inválidas
                print(f"❌ Login falhou: {data.email}")
                
                return LoginResponse(
                    success=False,
                    message="Email ou senha incorretos"
                )
                
        except Exception as e:
            # Erro interno
            print(f"🚨 Erro no login: {str(e)}")
            return LoginResponse(
                success=False,
                message="Erro interno do servidor"
            )

# Exportar instância
login_controller = LoginController()