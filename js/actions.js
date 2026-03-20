
// navigation > scroll

jQuery(document).ready(function($){
	
	  var scrollTop = 0;
	  $(window).scroll(function(){
		     scrollTop = $(window).scrollTop();
		     $('.counter').html(scrollTop);
		    
		    if (scrollTop >= 30) {
		    	$('body').addClass('scrolled-nav');
		    	$('.site-header').addClass('scrolled-nav');
		    } else if (scrollTop < 30) {
		    	$('body').removeClass('scrolled-nav');
		    	$('.site-header').removeClass('scrolled-nav');
		    } 
		    
	  }); 
});




