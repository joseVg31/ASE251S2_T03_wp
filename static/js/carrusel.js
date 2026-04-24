// Carrusel JavaScript Module
class Carrusel {
  constructor(element, options = {}) {
    this.element = element;
    this.options = {
      interval: 5000,
      autoPlay: true,
      showIndicators: true,
      ...options
    };
    this.currentIndex = 0;
    this.items = [];
    this.intervalId = null;
    this.init();
  }

  init() {
    this.createStructure();
    this.bindEvents();
    if (this.options.autoPlay) {
      this.startAutoPlay();
    }
  }

  createStructure() {
    const items = this.element.querySelectorAll('.carrusel-item');
    this.items = Array.from(items);
    
    // Create container
    const container = document.createElement('div');
    container.className = 'carrusel-container';
    
    // Move items to container
    items.forEach(item => container.appendChild(item));
    
    // Create navigation buttons
    const prevBtn = document.createElement('button');
    prevBtn.className = 'carrusel-nav prev';
    prevBtn.innerHTML = '‹';
    prevBtn.setAttribute('aria-label', 'Anterior');
    
    const nextBtn = document.createElement('button');
    nextBtn.className = 'carrusel-nav next';
    nextBtn.innerHTML = '›';
    nextBtn.setAttribute('aria-label', 'Siguiente');
    
    // Create indicators
    let indicators = null;
    if (this.options.showIndicators && this.items.length > 1) {
      indicators = document.createElement('div');
      indicators.className = 'carrusel-indicators';
      
      this.items.forEach((_, index) => {
        const indicator = document.createElement('button');
        indicator.className = 'carrusel-indicator';
        indicator.setAttribute('aria-label', `Slide ${index + 1}`);
        if (index === 0) indicator.classList.add('active');
        indicators.appendChild(indicator);
      });
    }
    
    // Assemble carrusel
    this.element.innerHTML = '';
    this.element.appendChild(container);
    this.element.appendChild(prevBtn);
    this.element.appendChild(nextBtn);
    if (indicators) this.element.appendChild(indicators);
    
    // Store references
    this.container = container;
    this.prevBtn = prevBtn;
    this.nextBtn = nextBtn;
    this.indicators = indicators;
  }

  bindEvents() {
    this.prevBtn.addEventListener('click', () => this.prev());
    this.nextBtn.addEventListener('click', () => this.next());
    
    if (this.indicators) {
      const indicatorButtons = this.indicators.querySelectorAll('.carrusel-indicator');
      indicatorButtons.forEach((btn, index) => {
        btn.addEventListener('click', () => this.goTo(index));
      });
    }
    
    // Pause on hover
    this.element.addEventListener('mouseenter', () => this.stopAutoPlay());
    this.element.addEventListener('mouseleave', () => {
      if (this.options.autoPlay) this.startAutoPlay();
    });
  }

  goTo(index) {
    this.currentIndex = index;
    this.updatePosition();
    this.updateIndicators();
  }

  next() {
    this.currentIndex = (this.currentIndex + 1) % this.items.length;
    this.updatePosition();
    this.updateIndicators();
  }

  prev() {
    this.currentIndex = (this.currentIndex - 1 + this.items.length) % this.items.length;
    this.updatePosition();
    this.updateIndicators();
  }

  updatePosition() {
    const offset = -this.currentIndex * 100;
    this.container.style.transform = `translateX(${offset}%)`;
  }

  updateIndicators() {
    if (!this.indicators) return;
    
    const indicators = this.indicators.querySelectorAll('.carrusel-indicator');
    indicators.forEach((indicator, index) => {
      indicator.classList.toggle('active', index === this.currentIndex);
    });
  }

  startAutoPlay() {
    this.stopAutoPlay();
    this.intervalId = setInterval(() => this.next(), this.options.interval);
  }

  stopAutoPlay() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  // Static method to initialize all carruseles
  static initAll(selector = '.carrusel') {
    const carruseles = document.querySelectorAll(selector);
    carruseles.forEach(carrusel => new Carrusel(carrusel));
  }
}

// Auto-initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  Carrusel.initAll();
});
