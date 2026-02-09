"""
Controller de Usuários - FastAPI
Gerencia a listagem de usuários
"""

import sys
import os
from pydantic import BaseModel

# Adicionar diretório src ao path
sys.path.append(os.path.join(os.path.dirname(__file__), '..'))

from services.auth_service import usuario_manager

# ============================================
# MODELOS PYDANTIC
# ============================================

class Usuario(BaseModel):
    """Modelo de usuário (sem informações sensíveis)"""
    id: int
    nome: str
    email: str
    setor: str
    data_criacao: str

class UsuariosResponse(BaseModel):
    """Modelo para resposta de listagem de usuários"""
    success: bool
    usuarios: list[Usuario]
    total: int
    error: str | None = None

# ============================================
# CONTROLLER
# ============================================

class UsuariosController:
    """Controller para listar usuários"""
    
    @staticmethod
    async def listar() -> UsuariosResponse:
        """
        GET /api/usuarios/listar
        Lista todos os usuários cadastrados
        
        Returns:
            UsuariosResponse com lista de usuários
        """
        try:
            # Buscar todos os usuários no banco
            usuarios = usuario_manager.listar_usuarios()
            
            # Converter para modelo Pydantic
            usuarios_lista = [
                Usuario(
                    id=u['id'],
                    nome=u['nome'],
                    email=u['email'],
                    setor=u['setor'],
                    data_criacao=u['data_criacao']
                )
                for u in usuarios
            ]
            
            print(f"📋 Listando {len(usuarios_lista)} usuários")
            
            return UsuariosResponse(
                success=True,
                usuarios=usuarios_lista,
                total=len(usuarios_lista)
            )
            
        except Exception as e:
            print(f"🚨 Erro ao listar usuários: {str(e)}")
            return UsuariosResponse(
                success=False,
                usuarios=[],
                total=0,
                error="Erro ao listar usuários"
            )

# Exportar instância
usuarios_controller = UsuariosController()