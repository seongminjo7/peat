const resolutionOverlay = {
  init() {
    this.overlayElement = document.getElementById('resolutionOverlay');
    this.minWidth = 1800;

    window.addEventListener('load', () => this.checkWidth());
    window.addEventListener('resize', () => this.checkWidth());
  },

  checkWidth() {
    if (window.innerWidth < this.minWidth) {
      this.show();
    } else {
      this.hide();
    }
  },

  show() {
    if (this.overlayElement) {
      this.overlayElement.style.display = 'flex';
      // 전체 페이지 스크롤 및 터치 완전 봉쇄
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
    }
  },

  hide() {
    if (this.overlayElement) {
      this.overlayElement.style.display = 'none';
      // 다시 원상 복구
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    }
  }
};

resolutionOverlay.init();