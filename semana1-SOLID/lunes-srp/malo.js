// ❌ SRP VIOLADO - 5 RESPONSABILIDADES
class OrderManager {
  constructor(items) { this.items = items; }
  
  calculateTotal() {
    return this.items.reduce((sum, i) => sum + i.price, 0);
  }
  
  calculateTax() {
    return this.calculateTotal() * 0.12; // Guatemala
  }
  
  sendConfirmationEmail(email) {
    console.log(`Email a ${email}: Orden #123 confirmada`);
  }
  
  saveToDatabase(db) {
    db.orders.insert({ items: this.items, total: this.calculateTotal() });
  }
  
  generatePDFReport() {
    console.log("PDF generado: orden123.pdf");
  }
}

// USO (PROBLEMÁTICO)
const order = new OrderManager([{price: 100}, {price: 50}]);
order.sendConfirmationEmail("jose@empresa.gt");
order.saveToDatabase(db);
order.generatePDFReport(); // ¿OrderManager genera PDFs?
