// Patrón Singleton en JavaScript - Ejemplo de Banco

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
    console.log(`🏦 Saldo del banco: $${this.saldo}`);
  }
}

// -----------------------------
// Uso del Singleton
const banco1 = new Banco();
banco1.depositar(1000);

const banco2 = new Banco(); // No se crea otro banco
banco2.retirar(300);

banco1.verSaldo(); // Muestra saldo compartido
banco2.verSaldo(); // Mismo saldo

console.log(banco1 === banco2); // true ✅
