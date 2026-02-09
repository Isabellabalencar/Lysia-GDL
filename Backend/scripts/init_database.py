"""
Script de inicialização do banco de dados Lysia GDL
Cria a tabela de usuários e insere um usuário teste
SEM HASH DE SENHA (DESENVOLVIMENTO)
"""

import sqlite3
import os
from datetime import datetime
from pathlib import Path

# Caminho do banco de dados (relativo ao diretório Backend)
BASE_DIR = Path(__file__).resolve().parent.parent
DB_DIR = BASE_DIR / 'database'
DB_PATH = DB_DIR / 'lysia_gdl.db'

def create_database():
    """
    Cria o banco de dados e a tabela de usuários
    """
    print("=" * 70)
    print("  LYSIA GDL - INICIALIZAÇÃO DO BANCO DE DADOS")
    print("  (SEM HASH - DESENVOLVIMENTO)")
    print("=" * 70)
    print()
    
    # Criar diretório database se não existir
    DB_DIR.mkdir(exist_ok=True)
    print(f"📁 Diretório database: {DB_DIR}")
    
    # Verificar se banco já existe
    if DB_PATH.exists():
        print("\n⚠️  Banco de dados já existe!")
        resposta = input("Deseja recriar o banco? Isso apagará todos os dados. (s/N): ").strip().lower()
        if resposta != 's':
            print("❌ Operação cancelada.")
            return
        DB_PATH.unlink()
        print("🗑️  Banco de dados anterior removido.")
    
    print(f"\n🗄️  Criando banco de dados em: {DB_PATH}")
    
    # Conectar ao banco (cria se não existir)
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    # Criar tabela Usuario
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS Usuario (
            Id INTEGER PRIMARY KEY AUTOINCREMENT,
            Nome TEXT NOT NULL,
            Senha TEXT NOT NULL,
            Setor TEXT NOT NULL,
            Email TEXT NOT NULL UNIQUE,
            CPF TEXT NOT NULL UNIQUE,
            Data_Criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    print("✅ Tabela 'Usuario' criada com sucesso!")
    
    # Inserir usuário administrador padrão (SENHA EM TEXTO PLANO)
    print("\n👤 Criando usuário administrador padrão...")
    
    usuario_admin = {
        'Nome': 'Admin Teste',
        'Senha': '44123',  # SENHA EM TEXTO PLANO
        'Setor': 'Administração',
        'Email': 'admin@lysia.com',
        'CPF': '12345678900'
    }
    
    try:
        cursor.execute('''
            INSERT INTO Usuario (Nome, Senha, Setor, Email, CPF)
            VALUES (?, ?, ?, ?, ?)
        ''', (
            usuario_admin['Nome'],
            usuario_admin['Senha'],
            usuario_admin['Setor'],
            usuario_admin['Email'],
            usuario_admin['CPF']
        ))
        
        conn.commit()
        print("✅ Usuário administrador criado com sucesso!")
        print(f"\n📋 Credenciais do administrador:")
        print(f"   Nome: {usuario_admin['Nome']}")
        print(f"   Email: {usuario_admin['Email']}")
        print(f"   Senha: {usuario_admin['Senha']}")
        print(f"   Setor: {usuario_admin['Setor']}")
        print(f"\n⚠️  ATENÇÃO: Senha em TEXTO PLANO (apenas para desenvolvimento)")
        
    except sqlite3.IntegrityError:
        print(f"⚠️  Usuário administrador já existe no banco de dados")
    
    # Exibir estrutura da tabela
    print("\n📊 Estrutura da tabela Usuario:")
    cursor.execute("PRAGMA table_info(Usuario)")
    columns = cursor.fetchall()
    
    print("\n┌──────────────────────────────────────────────────────────────┐")
    print("│ ID │ Nome da Coluna   │ Tipo      │ Restrições            │")
    print("├──────────────────────────────────────────────────────────────┤")
    for col in columns:
        col_id, name, type_, notnull, default, pk = col
        constraints = []
        if pk:
            constraints.append("PRIMARY KEY")
        if notnull:
            constraints.append("NOT NULL")
        
        constraint_str = ", ".join(constraints) if constraints else "-"
        print(f"│ {col_id:<2} │ {name:<16} │ {type_:<9} │ {constraint_str:<21} │")
    print("└──────────────────────────────────────────────────────────────┘")
    
    # Listar usuários (sem mostrar senha)
    print("\n👥 Usuários cadastrados:")
    cursor.execute("SELECT Id, Nome, Email, Setor, Data_Criacao FROM Usuario")
    usuarios = cursor.fetchall()
    
    print("\n┌────────────────────────────────────────────────────────────────────────┐")
    print("│ ID │ Nome              │ Email                 │ Setor              │")
    print("├────────────────────────────────────────────────────────────────────────┤")
    for usuario in usuarios:
        id_user, nome, email, setor, data = usuario
        print(f"│ {id_user:<2} │ {nome:<17} │ {email:<21} │ {setor:<18} │")
    print("└────────────────────────────────────────────────────────────────────────┘")
    
    conn.close()
    
    print("\n" + "=" * 70)
    print("✅ Banco de dados inicializado com sucesso!")
    print("=" * 70)
    print(f"\n📍 Localização: {DB_PATH}")
    print("\n💡 Próximos passos:")
    print("   1. Execute o servidor: python main.py")
    print("   2. Use as credenciais acima para fazer login")
    print("   3. Acesse: http://localhost:8000/api")
    print()

def verify_database():
    """
    Verifica se o banco de dados existe e está funcionando
    """
    if not DB_PATH.exists():
        print(f"\n❌ Banco de dados não encontrado em: {DB_PATH}")
        print("💡 Execute este script para criar o banco de dados.")
        return False
    
    try:
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute("SELECT COUNT(*) FROM Usuario")
        count = cursor.fetchone()[0]
        conn.close()
        print(f"\n✅ Banco de dados OK!")
        print(f"📊 Total de usuários cadastrados: {count}")
        return True
    except Exception as e:
        print(f"\n❌ Erro ao verificar banco de dados: {e}")
        return False

if __name__ == "__main__":
    import sys
    
    print("=" * 70)
    print("  LYSIA GDL - SISTEMA DE GESTÃO HOSPITALAR")
    print("  Inicialização do Banco de Dados")
    print("=" * 70)
    print()
    
    # Verificar se foi passado argumento
    if len(sys.argv) > 1 and sys.argv[1] == 'check':
        # Apenas verificar se banco existe
        verify_database()
    else:
        # Criar banco de dados
        create_database()