// ===============================
// 🏦 Banco Singleton Interactivo
// ===============================

// Clase Banco implementando Singleton
class Banco {
  constructor() {
    if (Banco.instance) {
      return Banco.instance;
    }

    this.saldo = 0;
    Banco.instance = this;
    console.log("🏦 Banco creado");
  }

  depositar(monto) {
    this.saldo += monto;
    console.log(`💰 Depositaste: $${monto}. Saldo actual: $${this.saldo}`);
  }

  retirar(monto) {
    if (monto <= this.saldo) {
      this.saldo -= monto;
      console.log(`💸 Retiraste: $${monto}. Saldo actual: $${this.saldo}`);
    } else {
      console.log("❌ Fondos insuficientes");
    }
  }

  verSaldo() {
    console.log(`🏦 Saldo actual del banco: $${this.saldo}`);
  }
}

// ==================================================
// 🧑‍💻 Interfaz de consola con readline
// ==================================================
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const banco = new Banco();

function mostrarMenu() {
  console.log("\n========= MENÚ =========");
  console.log("1. Depositar dinero");
  console.log("2. Retirar dinero");
  console.log("3. Ver saldo");
  console.log("4. Salir");
  rl.question("👉 Elige una opción: ", manejarOpcion);
}

function manejarOpcion(opcion) {
  switch (opcion) {
    case "1":
      rl.question("💵 Ingrese el monto a depositar: ", (monto) => {
        banco.depositar(Number(monto));
        mostrarMenu();
      });
      break;

    case "2":
      rl.question("💸 Ingrese el monto a retirar: ", (monto) => {
        banco.retirar(Number(monto));
        mostrarMenu();
      });
      break;

    case "3":
      banco.verSaldo();
      mostrarMenu();
      break;

    case "4":
      console.log("👋 Gracias por usar el Banco!");
      rl.close();
      break;

    default:
      console.log("❌ Opción no válida, intenta de nuevo.");
      mostrarMenu();
  }
}

// Iniciar menú
mostrarMenu();
