/**
* Template Name: Moderna
* Template URL: https://bootstrapmade.com/free-bootstrap-template-corporate-moderna/
* Updated: Aug 07 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  function runWhenLoaded(callback) {
    if (document.readyState === 'complete') {
      callback();
    } else {
      window.addEventListener('load', callback, { once: true });
    }
  }

  document.addEventListener('scroll', toggleScrolled);
  runWhenLoaded(toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  mobileNavToggleBtn.addEventListener('click', mobileNavToogle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    runWhenLoaded(() => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  runWhenLoaded(toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  runWhenLoaded(aosInit);

  /**
   * Auto generate the carousel indicators
   */
  document.querySelectorAll('.carousel-indicators').forEach((carouselIndicator) => {
    carouselIndicator.closest('.carousel').querySelectorAll('.carousel-item').forEach((carouselItem, index) => {
      if (index === 0) {
        carouselIndicator.innerHTML += `<li data-bs-target="#${carouselIndicator.closest('.carousel').id}" data-bs-slide-to="${index}" class="active"></li>`;
      } else {
        carouselIndicator.innerHTML += `<li data-bs-target="#${carouselIndicator.closest('.carousel').id}" data-bs-slide-to="${index}"></li>`;
      }
    });
  });

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  runWhenLoaded(initSwiper);

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });


	const initializeServiceLinks = function () {
	  const porticoLinks = document.querySelectorAll('[data-portico-path]');
    const porticoEsrLinks = document.querySelectorAll('[data-esr-portico-path]');
	  const porticoVenLinks = document.querySelectorAll('[data-ven-portico-path]');
    const porticoEmpLinks = document.querySelectorAll('[data-emp-portico-path]');
    const porticoResLinks = document.querySelectorAll('[data-res-portico-path]');
    const porticoFmrLinks = document.querySelectorAll('[data-fmr-portico-path]');
    const porticoAppLinks = document.querySelectorAll('[data-app-portico-path]');

	  const enerGovLinks = document.querySelectorAll('[data-energov-path]');
	  const cmLinks = document.querySelectorAll('[data-cm-path]');
	  const mmLinks = document.querySelectorAll('[data-mm-path]');
    const exLinks = document.querySelectorAll('[data-ex-path]');
	  const rootHost = window.location.hostname;

	  const sandboxIDMatch = rootHost.match(/^(.*?)\-infrastructure/);
	  let sandboxID = sandboxIDMatch ? sandboxIDMatch[1] : "";

	  const knownPrefixes = ["eccdemocl-01", "eccdemocl-02"];

	  let workspaceId = window.workspaceOverride || "";
	  if (!workspaceId) {
		if (sandboxID.includes("eccdemocl-prime")) {
		  workspaceId = "eccdemocl";
	    } else if (sandboxID.startsWith("eccdemocl-")) {
		  workspaceId = sandboxID;
		  }
	  }

	  const porticoBaseUrl = `https://${workspaceId}.tylerportico.com`;
    const porticoEsrBaseUrl = `https://${workspaceId}.esr.tylerapp.com/requestcreate/main`;
    const porticoVenBaseUrl = `https://${workspaceId}.vendoraccess.tylerapp.com/main`;
    const porticoEmpBaseUrl = `https://${workspaceId}.employeeaccess.tylerapp.com/main`;
    const porticoResBaseUrl = `https://${workspaceId}.residentaccess.tylerapp.com/main`;
    const porticoAppBaseUrl = `https://${workspaceId}.employeeaccess.tylerapp.com/resident/jobs/job-list/jobs`;
    const porticoFmrBaseUrl = `https://${workspaceId}.employeeaccess.tylerapp.com/resident/register`;
	  const enerGovBaseUrl = `https://${sandboxID}-infrastructure.echo.tylerdeploy.com`;
	  const cmBaseUrl = `https://${sandboxID}-application.echo.tylerdeploy.com`;
	  const mmBaseUrl = `https://${sandboxID}-application.echo.tylerdeploy.com`;
    const exBaseUrl = `https://${sandboxID}-infrastructure.echo.tylerdeploy.com`;

	  // Anchor tag updates
	  porticoLinks.forEach(el => {
		const path = el.getAttribute("data-portico-path");
		el.href = `${porticoBaseUrl}${path}`;
		if (!el.target) el.target = "_blank";
		el.rel = "noopener noreferrer";
	  });

    porticoVenLinks.forEach(el => {
		const path = el.getAttribute("data-ven-portico-path");
		el.href = `${porticoVenBaseUrl}${path}`;
		if (!el.target) el.target = "_blank";
		el.rel = "noopener noreferrer";
	  });

    porticoEsrLinks.forEach(el => {
		const path = el.getAttribute("data-esr-portico-path");
		el.href = `${porticoEsrBaseUrl}${path}`;
		if (!el.target) el.target = "_blank";
		el.rel = "noopener noreferrer";
	  }); 

    porticoFmrLinks.forEach(el => {
		const path = el.getAttribute("data-fmr-portico-path");
		el.href = `${porticoFmrBaseUrl}${path}`;
		if (!el.target) el.target = "_blank";
		el.rel = "noopener noreferrer";
	  });

    porticoEmpLinks.forEach(el => {
		const path = el.getAttribute("data-emp-portico-path");
		el.href = `${porticoEmpBaseUrl}${path}`;
		if (!el.target) el.target = "_blank";
		el.rel = "noopener noreferrer";
	  });

    porticoResLinks.forEach(el => {
		const path = el.getAttribute("data-res-portico-path");
		el.href = `${porticoResBaseUrl}${path}`;
		if (!el.target) el.target = "_blank";
		el.rel = "noopener noreferrer";
	  });

    porticoAppLinks.forEach(el => {
		const path = el.getAttribute("data-app-portico-path");
		el.href = `${porticoAppBaseUrl}${path}`;
		if (!el.target) el.target = "_blank";
		el.rel = "noopener noreferrer";
	  });

	  enerGovLinks.forEach(el => {
		const path = el.getAttribute("data-energov-path");
		el.href = `${enerGovBaseUrl}${path}`;
		if (!el.target) el.target = "_blank";
		el.rel = "noopener noreferrer";
	  });

	  cmLinks.forEach(el => {
		const path = el.getAttribute("data-cm-path");
		el.href = `${cmBaseUrl}${path}`;
		if (!el.target) el.target = "_blank";
		el.rel = "noopener noreferrer";
	  });
	  
	  mmLinks.forEach(el => {
		const path = el.getAttribute("data-mm-path");
		el.href = `${mmBaseUrl}${path}`;
		if (!el.target) el.target = "_blank";
		el.rel = "noopener noreferrer";
	  });

    exLinks.forEach(el => {
		const path = el.getAttribute("data-ex-path");
		el.href = `${exBaseUrl}${path}`;
		if (!el.target) el.target = "_blank";
		el.rel = "noopener noreferrer";
	  });

	  // Iframe support
	  const iframes = document.querySelectorAll("iframe[data-portico-path], iframe[data-fmr-portico-path], iframe[data-esr-portico-path], iframe[data-ven-portico-path], iframe[data-emp-portico-path], iframe[data-res-portico-path], iframe[data-app-portico-path], iframe[data-energov-path], iframe[data-cm-path], iframe[data-ex-path], iframe[data-mm-path]");

	  iframes.forEach(iframe => {
		if (iframe.hasAttribute("data-portico-path")) {
		  const path = iframe.getAttribute("data-portico-path");
		  iframe.src = `${porticoBaseUrl}${path}`;
		} else if (iframe.hasAttribute("data-fmr-portico-path")) {
		  const path = iframe.getAttribute("data-fmr-portico-path");
		  iframe.src = `${porticoFmrBaseUrl}${path}`;
		} else if (iframe.hasAttribute("data-esr-portico-path")) {
		  const path = iframe.getAttribute("data-esr-portico-path");
		  iframe.src = `${porticoEsrBaseUrl}${path}`;
		} else if (iframe.hasAttribute("data-ven-portico-path")) {
		  const path = iframe.getAttribute("data-ven-portico-path");
		  iframe.src = `${porticoVenBaseUrl}${path}`;
		} else if (iframe.hasAttribute("data-emp-portico-path")) {
		  const path = iframe.getAttribute("data-emp-portico-path");
		  iframe.src = `${porticoEmpBaseUrl}${path}`;
		} else if (iframe.hasAttribute("data-res-portico-path")) {
		  const path = iframe.getAttribute("data-res-portico-path");
		  iframe.src = `${porticoResBaseUrl}${path}`;
		} else if (iframe.hasAttribute("data-app-portico-path")) {
		  const path = iframe.getAttribute("data-app-portico-path");
		  iframe.src = `${porticoAppBaseUrl}${path}`;
		} else if (iframe.hasAttribute("data-energov-path")) {
		  const path = iframe.getAttribute("data-energov-path");
		  iframe.src = `${enerGovBaseUrl}${path}`;
		} else if (iframe.hasAttribute("data-cm-path")) {
		  const path = iframe.getAttribute("data-cm-path");
		  iframe.src = `${cmBaseUrl}${path}`;
      } else if (iframe.hasAttribute("data-ex-path")) {
		  const path = iframe.getAttribute("data-ex-path");
		  iframe.src = `${exBaseUrl}${path}`;
		} else if (iframe.hasAttribute("data-mm-path")) {
		  const path = iframe.getAttribute("data-mm-path");
		  iframe.src = `${mmBaseUrl}${path}`;
		}
	  });
	};

	if (document.readyState === 'loading') {
	  document.addEventListener('DOMContentLoaded', initializeServiceLinks, { once: true });
	} else {
	  initializeServiceLinks();
	}



})();