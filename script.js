/**
 * Blush & Bloom Cleaning - Premium Boutique Brand Animations & Interactions
 * Custom Core Script using jQuery & Pure JavaScript
 */

$(document).ready(function () {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // 1. PAGE LOADING EXPERIENCE
  // Animate progress bar as indicators of luxury boutique initialization
  const $progressBar = $('#page-progress-bar');
  $progressBar.css('width', '30%');

  $('body').addClass('overflow-hidden');

  $(window).on('load', function () {
    $progressBar.animate({ width: '100%' }, 400, function () {
      $progressBar.fadeOut(300);
      $('body').removeClass('overflow-hidden');
    });
  });

  // Fallback if loading is delayed
  setTimeout(function () {
    if ($progressBar.is(':visible')) {
      $progressBar.animate({ width: '100%' }, 200, function () {
        $progressBar.fadeOut(200);
      });
    }
  }, 1500);


  // 2. BOUTIQUE SPARKLERS (CURSOR EFFECTS)
  // Generating twinkling sparkles upon hovering luxury active buttons
  function createSparkle(x, y) {
    const symbols = ['✦', '✧', '★', '❈', '🌸'];
    const randomSymbol = symbols[Math.floor(Math.random() * symbols.length)];
    const $sparkle = $('<span class="sparkle-particle">' + randomSymbol + '</span>');

    // Randomize initial placement offsets
    const offsetX = (Math.random() * 20 - 10);
    const offsetY = (Math.random() * 20 - 10);

    $sparkle.css({
      left: (x + offsetX) + 'px',
      top: (y + offsetY) + 'px',
      color: Math.random() > 0.4 ? '#B18763' : '#E5CFC2'
    });

    $('body').append($sparkle);

    // Remove sparkle after animation ends
    setTimeout(function () {
      $sparkle.remove();
    }, 800);
  }

  // Track cursor movement on premium elements for sparkler emission
  $(document).on('mousemove', '.interactive-sparkle', function (e) {
    if (Math.random() < 0.12) { // Debounce spawning
      createSparkle(e.pageX, e.pageY);
    }
  });

  $(document).on('click', '.interactive-sparkle', function (e) {
    // Generate a beautiful burst of sparkles on click
    for (let i = 0; i < 8; i++) {
      setTimeout(function () {
        createSparkle(e.pageX + (Math.random() * 40 - 20), e.pageY + (Math.random() * 40 - 20));
      }, i * 40);
    }
  });


  // 3. SECURE BEFORE & AFTER SLIDER (TOUCH + DESKTOP AGNOSTIC)
  $('.ba-comparison-slider').each(function () {
    const $slider = $(this);
    const $afterContainer = $slider.find('.ba-after-image-container');
    const $handle = $slider.find('.ba-slider-handle');
    let isDragging = false;

    function adjustSlider(clientX) {
      const sliderRect = $slider[0].getBoundingClientRect();
      const sliderWidth = sliderRect.width;
      let xOffset = clientX - sliderRect.left;

      // Constrain inside bounds
      if (xOffset < 0) xOffset = 0;
      if (xOffset > sliderWidth) xOffset = sliderWidth;

      // Calculate percentage
      const percentage = (xOffset / sliderWidth) * 100;

      // Update positions
      $afterContainer.css('width', percentage + '%');
      $handle.css('left', percentage + '%');
    }

    // Touch Support
    $slider.on('touchstart touchmove', function (e) {
      const touch = e.originalEvent.touches[0];
      adjustSlider(touch.clientX);
    });

    // Handle Drag start
    $slider.on('mousedown', function (e) {
      // Avoid text highlight
      e.preventDefault();
      isDragging = true;
      $slider.addClass('active-dragging');
    });

    $(document).on('mousemove', function (e) {
      if (!isDragging) return;
      adjustSlider(e.clientX);
    });

    $(document).on('mouseup', function () {
      if (isDragging) {
        isDragging = false;
        $slider.removeClass('active-dragging');
      }
    });
  });


  // 4. ANIMATED STATS AND COUNTERS (SCROLL INJECTION)
  let statsAnimated = false;

  function runStatsAnimation() {
    if (statsAnimated) return;

    const $statsSection = $('#about-statistics');
    if (!$statsSection.length) return;

    const topOffset = $statsSection.offset().top - window.innerHeight + 100;
    const scrollPosition = $(window).scrollTop();

    if (scrollPosition > topOffset) {
      statsAnimated = true;

      $('.stat-number').each(function () {
        const $el = $(this);
        const targetValue = parseInt($el.data('target'));
        const prefix = $el.data('prefix') || '';
        const suffix = $el.data('suffix') || '';

        $({ countNum: 0 }).animate({ countNum: targetValue }, {
          duration: 2000,
          easing: 'swing',
          step: function () {
            let formattedNum = Math.floor(this.countNum);
            // Add comma formatting if values are large
            if (formattedNum >= 1000) {
              formattedNum = formattedNum.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
            }
            $el.text(prefix + formattedNum + suffix);
          },
          complete: function () {
            // Guarantee final target number text displays accurately
            let finalFormatted = targetValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
            $el.text(prefix + finalFormatted + suffix);
          }
        });
      });
    }
  }

  $(window).on('scroll', runStatsAnimation);
  runStatsAnimation(); // run once on initialization state


  // 5. TESTIMONIAL FADE CAROUSEL (AUTO-SLIDE)
  const $slides = $('.testimonial-fade-track .testimonial-slide');
  const $bulletsContainer = $('#testimonial-bullets');
  let currentIndex = 0;
  const slideCount = $slides.length;
  let isTestimonialTransitioning = false;

  $slides.each(function (index) {
    const $bullet = $('<button type="button" class="w-3 h-3 rounded-full bg-stone-300 transition-all duration-300" aria-label="Go to review ' + (index + 1) + '"></button>');
    if (index === 0) {
      $bullet.addClass('bg-[#B18763] scale-125 w-6');
    }
    $bullet.on('click', function () {
      goToSlide(index);
    });
    $bulletsContainer.append($bullet);
  });

  function goToSlide(index) {
    if (isTestimonialTransitioning || slideCount === 0) return;
    if (index < 0) index = slideCount - 1;
    if (index >= slideCount) index = 0;
    if (index === currentIndex) return;

    isTestimonialTransitioning = true;
    const $current = $slides.eq(currentIndex);
    const $next = $slides.eq(index);

    $current.removeClass('testimonial-slide-active');
    $next.addClass('testimonial-slide-active');

    currentIndex = index;

    $bulletsContainer.children().removeClass('bg-[#B18763] w-6 scale-125').addClass('bg-stone-300 w-3');
    $bulletsContainer.children().eq(currentIndex).addClass('bg-[#B18763] w-6 scale-125').removeClass('bg-stone-300 w-3');

    setTimeout(function () {
      isTestimonialTransitioning = false;
    }, 700);
  }

  $('#prev-testimonial').on('click', function () {
    goToSlide(currentIndex - 1);
  });

  $('#next-testimonial').on('click', function () {
    goToSlide(currentIndex + 1);
  });

  let testimonialInterval = setInterval(function () {
    goToSlide(currentIndex + 1);
  }, 6000);

  $('.testimonial-container').hover(
    function () { clearInterval(testimonialInterval); },
    function () {
      testimonialInterval = setInterval(function () {
        goToSlide(currentIndex + 1);
      }, 6000);
    }
  );


  // 5B. INSTANT PRICE ESTIMATE CALCULATOR
  const calcState = {
    homeSize: 'small',
    serviceType: 'regular',
    frequency: 0
  };

  const CURRENCY = '£';
  const HOME_BASE = { small: 99, medium: 145, large: 209 };
  const SERVICE_MULT = {
    regular: 1,
    deep: 1.45,
    'end-of-tenancy': 1.7,
    'airbnb-holiday': 1.4,
    office: 1.3,
    'kitchen-bathroom': 1.15,
    'general-tidying': 0.88
  };
  const FREQ_MULT = [1, 0.88, 0.92, 0.95];
  const FREQ_LABELS = ['One-Time', 'Weekly', 'Bi-Weekly', 'Monthly'];
  const MIN_ESTIMATE = 69;
  const SERVICE_MAP = {
    regular: 'regular-house',
    deep: 'deep-clean',
    'end-of-tenancy': 'end-of-tenancy',
    'airbnb-holiday': 'airbnb-holiday',
    office: 'office-clean',
    'kitchen-bathroom': 'kitchen-bathroom',
    'general-tidying': 'general-tidying'
  };

  const WIZARD_PRICE_MULT = {
    'regular-house': 0.2,
    'deep-clean': 0.34,
    'end-of-tenancy': 0.42,
    'airbnb-holiday': 0.3,
    'office-clean': 0.28,
    'kitchen-bathroom': 0.22,
    'general-tidying': 0.16
  };

  function formatGBP(amount) {
    return CURRENCY + Math.round(amount).toLocaleString('en-GB');
  }

  const $calcTotal = $('#calc-total-display');
  const $calcBreakdown = $('#calc-breakdown');
  let displayedTotal = parseInt($calcTotal.attr('data-value'), 10) || 99;

  function getAddonTotal() {
    let sum = 0;
    $('.calc-addon-input:checked').each(function () {
      sum += parseInt($(this).val(), 10) || 0;
    });
    return sum;
  }

  function calculateEstimate() {
    const base = HOME_BASE[calcState.homeSize] || HOME_BASE.small;
    const mult = SERVICE_MULT[calcState.serviceType] || 1;
    const freq = FREQ_MULT[calcState.frequency] ?? 1;
    const addons = getAddonTotal();
    const subtotal = Math.round((base * mult + addons) * freq);
    return Math.max(subtotal, MIN_ESTIMATE);
  }

  function animateTotal(target) {
    const $el = $calcTotal;
    $el.addClass('is-updating');

    $({ val: displayedTotal }).stop(true).animate({ val: target }, {
      duration: 500,
      easing: 'swing',
      step: function () {
        $el.text(Math.round(this.val));
      },
      complete: function () {
        displayedTotal = target;
        $el.text(target).attr('data-value', target).removeClass('is-updating');
      }
    });
  }

  function renderBreakdown(total) {
    const base = HOME_BASE[calcState.homeSize];
    const serviceName = $('#calc-service-type option:selected').text();
    const freqLabel = FREQ_LABELS[calcState.frequency];
    const addonTotal = getAddonTotal();

    const homeLabels = { small: 'Small Apartment', medium: 'Medium Home', large: 'Large Home' };
    const items = [
      { label: 'Base · ' + (homeLabels[calcState.homeSize] || 'Home'), value: formatGBP(base) },
      { label: serviceName, value: '×' + SERVICE_MULT[calcState.serviceType] },
      { label: 'Frequency', value: freqLabel }
    ];

    if (addonTotal > 0) {
      items.push({ label: 'Add-ons', value: '+' + formatGBP(addonTotal) });
    }
    items.push({ label: 'Estimated visit', value: formatGBP(total), strong: true });

    $calcBreakdown.empty();
    items.forEach(function (item) {
      const $li = $('<li></li>');
      $li.append($('<span></span>').text(item.label));
      const $val = item.strong ? $('<strong></strong>') : $('<span></span>');
      $val.text(item.value);
      $li.append($val);
      $calcBreakdown.append($li);
    });
  }

  function updateCalculator() {
    const total = calculateEstimate();
    animateTotal(total);
    renderBreakdown(total);
  }

  $('.calc-option').on('click', function () {
    const group = $(this).data('calc');
    const value = $(this).data('value');
    const $group = $('.calc-option[data-calc="' + group + '"]');
    $group.removeClass('active').attr('aria-pressed', 'false');
    $(this).addClass('active').attr('aria-pressed', 'true');
    calcState[group] = value;
    updateCalculator();
  });

  $('#calc-service-type').on('change', function () {
    calcState.serviceType = $(this).val();
    updateCalculator();
  });

  $('.calc-addon-input').on('change', updateCalculator);

  $('#calc-frequency').on('input change', function () {
    const val = parseInt($(this).val(), 10);
    calcState.frequency = val;
    $('.calc-frequency-labels span').removeClass('active');
    $('[data-freq-label="' + val + '"]').addClass('active');
    updateCalculator();
  });

  updateCalculator();


  // 6. SCROLL REVEAL ANIMATIONS (SMOOTH ENTRIES)
  function handleScrollReveal() {
    $('.reveal-on-scroll').each(function () {
      const $el = $(this);
      const topOffset = $el.offset().top - window.innerHeight + 100;
      if ($(window).scrollTop() > topOffset) {
        $el.addClass('opacity-100 translate-y-0');
        $el.removeClass('opacity-0 translate-y-8');
      }
    });
  }

  $(window).on('scroll', handleScrollReveal);
  // Inject scroll classes on container creation
  $('.reveal-on-scroll').addClass('transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) opacity-0 translate-y-8');
  setTimeout(handleScrollReveal, 200); // Trigger once loaded


  // 7. SMOOTH LINK SCROLLS WITH HEADER CORRECTION
  $('a[href^="#"]').on('click', function (e) {
    e.preventDefault();
    const target = this.hash;
    const $target = $(target);

    if ($target.length) {
      const headerOffset = window.innerWidth < 768 ? 64 : 84;
      $('html, body').animate({
        scrollTop: $target.offset().top - headerOffset
      }, 800);
    }
  });


  // 8. MOBILE MENU DRAWER CONTROLS
  const $mobileMenu = $('#mobile-menu');
  $('#mobile-menu-toggle').on('click', function () {
    $mobileMenu.slideToggle(350);
  });

  $mobileMenu.find('a').on('click', function () {
    $mobileMenu.slideUp(300);
  });


  // 9. HIGH-END QUOTE BOOKING INTERACTIVE WIZARD
  let currentStep = 1;
  let selectedService = '';

  const $modal = $('#booking-modal');
  const $quoteForm = $('#quote-wizard-form');

  // Trigger Modal Opens
  $('.trigger-booking').on('click', function (e) {
    e.preventDefault();
    // Pre-populate service if clicked from specific card details
    const preService = $(this).data('service');
    if (preService) {
      selectedService = preService;
      $('.service-select-card').removeClass('border-amber-700 bg-amber-50/50').addClass('border-amber-100 bg-transparent');
      $('[data-service-val="' + preService + '"]').addClass('border-amber-700 bg-amber-50/50');
    }
    
    // Refresh Step
    resetWizard();
    $modal.addClass('active');
    $('body').addClass('overflow-hidden'); // locks root scroll
  });

  // Close Modal
  $('.close-modal, .modal-overlay').on('click', function (e) {
    // Only close if actually clicked outside card panel
    if (e.target === this || $(this).hasClass('close-modal') || $(this).hasClass('close-modal-inside')) {
      $modal.removeClass('active');
      $('body').removeClass('overflow-hidden');
    }
  });

  // Handle Wizard Service Card Selection
  $('.service-select-card').on('click', function () {
    $('.service-select-card').removeClass('border-stone-400 bg-orange-50/40').addClass('border-amber-100/40 bg-white/70');
    $(this).addClass('border-stone-400 bg-orange-50/40');
    selectedService = $(this).data('service-val');
  });

  // Navigate Steps
  $('.wizard-next').on('click', function () {
    if (currentStep === 1 && !selectedService) {
      alert('Please select a service structure to prepare your estimate.');
      return;
    }
    
    if (currentStep === 2) {
      // Basic validations
      if (!$('#client-sqft').val()) {
        alert('Please estimate your house size.');
        return;
      }
    }

    goToStep(currentStep + 1);
  });

  $('.wizard-prev').on('click', function () {
    goToStep(currentStep - 1);
  });

  function goToStep(step) {
    currentStep = step;
    
    // Toggle active Step views
    $('.wizard-step').addClass('hidden');
    $('#wizard-step-' + step).removeClass('hidden');

    // Update visual Step nodes
    $('.step-node').each(function () {
      const nodeStep = $(this).data('step-node');
      if (nodeStep < currentStep) {
        $(this).removeClass('active').addClass('completed').html('<svg class="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>');
      } else if (nodeStep === currentStep) {
        $(this).removeClass('completed').addClass('active').text(nodeStep);
      } else {
        $(this).removeClass('active completed').text(nodeStep);
      }
    });

    // Toggle navigation buttons
    if (currentStep === 1) {
      $('.wizard-prev').addClass('opacity-0 pointer-events-none');
    } else {
      $('.wizard-prev').removeClass('opacity-0 pointer-events-none');
    }

    if (currentStep === 3) {
      $('.wizard-next').addClass('hidden');
      $('.wizard-submit').removeClass('hidden');
    } else {
      $('.wizard-next').removeClass('hidden');
      $('.wizard-submit').addClass('hidden');
    }
  }

  function resetWizard() {
    currentStep = 1;
    selectedService = '';
    $('.service-select-card').removeClass('border-stone-400 bg-orange-50/40').addClass('border-amber-100/40 bg-white/70');
    $quoteForm[0].reset();
    $('#wizard-success').addClass('hidden');
    $('#wizard-stepper-head').removeClass('hidden');
    $('#wizard-actions-bar').removeClass('hidden');
    goToStep(1);
  }

  $('#calc-book-btn').on('click', function (e) {
    e.preventDefault();
    selectedService = SERVICE_MAP[calcState.serviceType] || 'regular-house';
    $('.service-select-card').removeClass('border-stone-400 bg-orange-50/40').addClass('border-amber-100/40 bg-white/70');
    $('[data-service-val="' + selectedService + '"]').addClass('border-stone-400 bg-orange-50/40').removeClass('border-amber-100/40 bg-white/70');
    resetWizard();
    $modal.addClass('active');
    $('body').addClass('overflow-hidden');
  });

  // Handle Estimate Quote Form Submission
  $quoteForm.on('submit', function (e) {
    e.preventDefault();

    // Collect data points
    const fullName = $('#client-name').val();
    const email = $('#client-email').val();
    const size = $('#client-sqft').val();

    const pricingMultiplier = WIZARD_PRICE_MULT[selectedService] || 0.22;
    const sizeVal = parseInt(size, 10) || 1000;
    const estimatedPrice = Math.max(Math.round(sizeVal * pricingMultiplier * 1.12), MIN_ESTIMATE);
    const estimateHigh = Math.round(estimatedPrice * 1.22);

    $('#summary-service-name').text(selectedService.toUpperCase().replace(/-/g, ' '));
    $('#summary-client-name').text(fullName);
    $('#estimated-quote-price').text(formatGBP(estimatedPrice) + ' – ' + formatGBP(estimateHigh));

    // Display with premium sparkles and slide out
    $('#wizard-step-3').addClass('hidden');
    $('#wizard-stepper-head').addClass('hidden');
    $('#wizard-actions-bar').addClass('hidden');
    $('#wizard-success').removeClass('hidden');

    // Trigger sparkly celebration particle burst around modal content boundaries
    const modalOffset = $('.modal-content').offset();
    const modalWidth = $('.modal-content').width();
    const modalHeight = $('.modal-content').height();

    for (let j = 0; j < 15; j++) {
      setTimeout(function () {
        createSparkle(
          modalOffset.left + (Math.random() * modalWidth),
          modalOffset.top + (Math.random() * modalHeight)
        );
      }, j * 120);
    }
  });
});
