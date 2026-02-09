"""
Serviço de Autenticação - Lysia GDL (COM DEBUG)
"""

import sqlite3
from typing import Optional, Dict, List
from pathlib import Path
import os

# Caminho do banco de dados
BASE_DIR = Path(__file__).resolve().parent.parent.parent
DB_PATH = BASE_DIR / 'database' / 'lysia_gdl.db'

# DEBUG: Imprimir caminho do banco
print("=" * 70)
print("🔍 DEBUG - AUTH SERVICE")
print("=" * 70)
print(f"📂 BASE_DIR: {BASE_DIR}")
print(f"📍 DB_PATH: {DB_PATH}")
print(f"✅ Banco existe? {DB_PATH.exists()}")
print("=" * 70)

class UsuarioManager:
    """Classe para gerenciar operações de usuários"""
    
    def __init__(self, db_path: str = None):
        self.db_path = db_path or DB_PATH
        print(f"🗄️ UsuarioManager inicializado com DB: {self.db_path}")
    
    def _get_connection(self):
        """Retorna conexão com o banco de dados"""
        print(f"🔌 Conectando ao banco: {self.db_path}")
        return sqlite3.connect(self.db_path)
    
    def autenticar(self, email: str, senha: str) -> Optional[Dict]:
        """
        Autentica um usuário (COM DEBUG)
        """
        print("\n" + "=" * 70)
        print("🔐 TENTATIVA DE LOGIN")
        print("=" * 70)
        print(f"📧 Email recebido: {email}")
        print(f"🔑 Senha recebida: {senha}")
        
        conn = self._get_connection()
        cursor = conn.cursor()
        
        # DEBUG: Listar todos os usuários do banco
        print("\n📋 Usuários no banco:")
        cursor.execute('SELECT Id, Email, Senha FROM Usuario')
        todos_usuarios = cursor.fetchall()
        for u in todos_usuarios:
            print(f"  • ID: {u[0]} | Email: {u[1]} | Senha: {u[2]}")
        
        # Buscar usuário com email e senha
        print(f"\n🔍 Buscando: Email='{email}' AND Senha='{senha}'")
        cursor.execute('''
            SELECT Id, Nome, Setor, Email, CPF FROM Usuario 
            WHERE Email = ? AND Senha = ?
        ''', (email, senha))
        
        usuario = cursor.fetchone()
        print(f"📦 Resultado da query: {usuario}")
        
        conn.close()
        
        if usuario:
            resultado = {
                'id': usuario[0],
                'nome': usuario[1],
                'setor': usuario[2],
                'email': usuario[3],
                'cpf': usuario[4]
            }
            print(f"✅ LOGIN BEM-SUCEDIDO!")
            print(f"👤 Usuário: {resultado}")
            return resultado
        else:
            print(f"❌ LOGIN FALHOU - Credenciais não encontradas")
            return None
    
    def criar_usuario(self, nome: str, senha: str, setor: str, 
                     email: str, cpf: str) -> Dict:
        """Cria um novo usuário"""
        conn = self._get_connection()
        cursor = conn.cursor()
        
        try:
            cursor.execute('''
                INSERT INTO Usuario (Nome, Senha, Setor, Email, CPF)
                VALUES (?, ?, ?, ?, ?)
            ''', (nome, senha, setor, email, cpf))
            
            conn.commit()
            usuario_id = cursor.lastrowid
            conn.close()
            
            return {
                'success': True,
                'message': 'Usuário criado com sucesso',
                'id': usuario_id
            }
        except sqlite3.IntegrityError as e:
            conn.close()
            if 'Email' in str(e):
                return {'success': False, 'message': 'Email já cadastrado'}
            elif 'CPF' in str(e):
                return {'success': False, 'message': 'CPF já cadastrado'}
            return {'success': False, 'message': 'Email ou CPF já cadastrado'}
        except Exception as e:
            conn.close()
            return {'success': False, 'message': f'Erro: {str(e)}'}
    
    def listar_usuarios(self) -> List[Dict]:
        """Lista todos os usuários"""
        conn = self._get_connection()
        cursor = conn.cursor()
        
        cursor.execute('''
            SELECT Id, Nome, Setor, Email, CPF, Data_Criacao FROM Usuario
            ORDER BY Nome
        ''')
        
        usuarios = cursor.fetchall()
        conn.close()
        
        return [{
            'id': u[0],
            'nome': u[1],
            'setor': u[2],
            'email': u[3],
            'cpf': u[4],
            'data_criacao': u[5]
        } for u in usuarios]

# Criar instância global
usuario_manager = UsuarioManager()