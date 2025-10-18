# Singleton Pattern: solo puede existir una instancia de la clase

class Singleton:
    __instances = {}

    def __new__(cls, *args, **kwargs):
        if cls not in cls.__instances:
            cls.__instances[cls] = super().__new__(cls)
        return cls.__instances[cls]

# Probando el Singleton
obj1 = Singleton()
obj2 = Singleton()
print(obj1 is obj2)  # Esto debe mostrar True ✅

# ------------------------------------------------------------

import sqlite3

class DatabaseConnection(Singleton):
    def __init__(self):
        # Evita reinicializar si ya está creada la conexión
        if not hasattr(self, 'connection'):
            self.connection = None

    def connect(self):
        if self.connection is None:
            self.connection = sqlite3.connect('demo_db.db')
            print("✅ Conexión establecida")

    def execute_q(self, query):
        cursor = self.connection.cursor()
        cursor.execute(query)
        self.connection.commit()
        print(f"📝 Query ejecutada: {query}")

    def close(self):
        if self.connection:
            self.connection.close()
            print("🔒 Conexión cerrada")

# ------------------------------------------------------------

# Instancia de la clase DatabaseConnection
db = DatabaseConnection()
db.connect()
db.execute_q('CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, name TEXT)')

# Segunda instancia (en realidad es la misma)
db2 = DatabaseConnection()
db2.execute_q('INSERT INTO users (name) VALUES ("John")')

# Verificación
print(f"¿Misma conexión? {db.connection is db2.connection}")

db.close()
