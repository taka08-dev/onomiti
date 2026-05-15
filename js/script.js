
jQuery("#js-header-open").on("click",function(){
    $(".drawer-icon").toggleClass("is-checked");
    $(".drawer-content").toggleClass("is-checked");
});

!(function () {
    const viewport = document.querySelector('meta[name="viewport"]');
    function switchViewport() {
      const value =
        window.outerWidth > 375
          ? 'width=device-width,initial-scale=1'
          : 'width=375';
      if (viewport.getAttribute('content') !== value) {
        viewport.setAttribute('content', value);
      }
    }
    addEventListener('resize', switchViewport, false);
    switchViewport();
  })();

 

  jQuery(function(){
    jQuery(".js-open").on("click",function(){
        var id = $(this).data('id');
        $('.overlay, .modal[data-id="modal' + id + '"]').fadeIn(300);
    }); 

    jQuery(".overlay, .js-close").on("click",function(){
        jQuery(".modal , .overlay").fadeOut(300);
    });
});

const swiper = new Swiper('#js-spot-swiper', {
  // Optional parameters
  loop: true,

  // Navigation arrows
  navigation: {
    nextEl: '#js-spot-prev',
    prevEl: '#js-spot-next',
  },

  slidesPerView: 1.52,

  spaceBetween:14,

  centeredSlides:true,

  breakpoints:{
    520:{
      slidesPerView:2,
      spaceBetween:20,
      centeredSlides:true,
    },
    650:{
      slidesPerView:3,
      spaceBetween:20,
      centeredSlides:true,
    },
    900:{
      slidesPerView:2,
      spaceBetween:36,
      centeredSlides:false ,
    },
    1200:{
      slidesPerView:2.5,
      spaceBetween:36,
      centeredSlides:false ,
    },
    1450:{
      slidesPerView:3.5,
      spaceBetween:36,
      centeredSlides:false ,
    }
  }
});

$(".js-accordion").on("click" ,function(e){
  e.preventDefault();

  if($(this).parent().hasClass("is-open")){
    $(this).parent().removeClass("is-open");
    $(this).next().slideUp();
  }else{
    $(this).parent().addClass("is-open");
    $(this).next().slideDown();
  }
});

function toggleScrollTop() {
  if ($(window).width() <= 900) {
    $("#js-scroll-top").hide();
    $(window).off("scroll"); // スクロールイベント解除
  } else {
    $(window).on("scroll", function() {
      if (80 < $(this).scrollTop()) {
        $("#js-scroll-top").fadeIn(300);
      } else {
        $("#js-scroll-top").fadeOut(300);
      }
    });
  }
}

toggleScrollTop();
$(window).on("resize", toggleScrollTop);

