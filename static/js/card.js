// Card JavaScript Module
class Card {
  constructor(element, options = {}) {
    this.element = element;
    this.options = {
      flipDuration: 600,
      ...options
    };
    this.isFlipped = false;
    this.init();
  }

  init() {
    this.element.classList.add('card');
    this.createStructure();
    this.bindEvents();
  }

  createStructure() {
    this.element.innerHTML = `
      <div class="card-inner">
        <div class="card-front">
          <div class="card-content">
            ${this.element.innerHTML}
          </div>
        </div>
        <div class="card-back">
          <div class="card-content">
            <h3>Detalles</h3>
            <p>Contenido adicional de la tarjeta</p>
          </div>
        </div>
      </div>
    `;
  }

  bindEvents() {
    this.element.addEventListener('click', () => this.flip());
  }

  flip() {
    this.isFlipped = !this.isFlipped;
    this.element.classList.toggle('flipped', this.isFlipped);
  }

  // Static method to initialize all cards
  static initAll(selector = '.card') {
    const cards = document.querySelectorAll(selector);
    cards.forEach(card => new Card(card));
  }
}

// Auto-initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  Card.initAll();
});
