





// NETTOYAGE AVIS -  enlever le "by" et le "on"  
jQuery(document).ready(function($){
  
    	var parent = document.getElementsByClassName("wpcr3_review");
		var i;
		for (i = 0; i < parent.length; i++) {
    	parent[i].getElementsByClassName("wpcr3_review_author")[0].innerHTML = parent[i].getElementsByClassName("wpcr3_review_author")[0].innerHTML.replace("by", "").replace("on", "");   
		}
    	
});


// remplacer les termes anglais    
jQuery(document).ready(function($){
  
    	// Create your own review
    	// créer un ID
        document.getElementsByClassName("wpcr3_show_btn")[0].setAttribute("id", "wpcr3_show_btn1");
		// remplacer
        var str = document.getElementById("wpcr3_show_btn1").innerHTML; 
		var res = str.replace("Create your own review", "Mettre votre avis en ligne ");
		document.getElementById("wpcr3_show_btn1").innerHTML = res;
		

		// Prénom Nom
		// Créer un ID
		$("[for=wpcr3_fname]").attr("id", "wpcr3_fname1");
		// remplacer
		var str = document.getElementById("wpcr3_fname1").innerHTML; 
		var res = str.replace("Prénom Nom: ", "Prénom Nom ");
		document.getElementById("wpcr3_fname1").innerHTML = res;
		
		
		// Mail
		// Créer un ID
		$("[for=wpcr3_femail]").attr("id", "wpcr3_femail1");
		// remplacer
		var str = document.getElementById("wpcr3_femail1").innerHTML; 
		var res = str.replace("Email: ", "Email ");
		document.getElementById("wpcr3_femail1").innerHTML = res;
		
		
		// Ville
		// Créer un ID
		$("[for=wpcr3_f1]").attr("id", "wpcr3_f11");
		// remplacer
		var str = document.getElementById("wpcr3_f11").innerHTML; 
		var res = str.replace("Ville: ", "Ville ");
		document.getElementById("wpcr3_f11").innerHTML = res;
		
	
		// Rating
		// Créer un ID
		$("[for=id_wpcr3_frating]").attr("id", "id_wpcr3_frating1");
		// remplacer
		var str = document.getElementById("id_wpcr3_frating1").innerHTML; 
		var res = str.replace("Rating: ", "Note ");
		document.getElementById("id_wpcr3_frating1").innerHTML = res;
		
		
		// Review
		// Créer un ID
		$("[for=id_wpcr3_ftext]").attr("id", "id_wpcr3_ftext1");
		// remplacer
		var str = document.getElementById("id_wpcr3_ftext1").innerHTML; 
		var res = str.replace("Review: ", "Votre témoignage ");
		document.getElementById("id_wpcr3_ftext1").innerHTML = res;
		
		
		// check
		// Créer un ID
		$("[name=wpcr3_fconfirm2]").parent().attr("id", "wpcr3_fconfirm2_id");
		// remplacer
		var str = document.getElementById("wpcr3_fconfirm2_id").innerHTML; 
		var res = str.replace("&nbsp; Check this box to confirm you are human.", "&nbsp; Cochez cette case pour confirmer que vous n'êtes pas une machine.");
		document.getElementById("wpcr3_fconfirm2_id").innerHTML = res;
		
		
		// Submit
		// Créer un ID
		document.getElementsByClassName("wpcr3_submit_btn")[0].setAttribute("id", "wpcr3_submit_btn1");
		// remplacer
		var str = document.getElementById("wpcr3_submit_btn1").innerHTML; 
		var res = str.replace("Submit", "Soumettre");
		document.getElementById("wpcr3_submit_btn1").innerHTML = res;
		
		
		// Cancel
		// Créer un ID
		document.getElementsByClassName("wpcr3_cancel_btn")[0].setAttribute("id", "wpcr3_cancel_btn1");
		// remplacer
		var str = document.getElementById("wpcr3_cancel_btn1").innerHTML; 
		var res = str.replace("Cancel", "Annuler");
		document.getElementById("wpcr3_cancel_btn1").innerHTML = res;
		
		
		// AJOUTER BUTON SLIDER full CSS
		//$(".wpcr3_review_item").before('<div class="navigation"><div><label for="slides_1"></label><label for="slides_2"></label><label for="slides_3"></label><label for="slides_4"></label><label for="slides_5"></label><label for="slides_6"></label></div></div>');
 	
		

});





// SLIDER CARROUSEL 
jQuery(document).ready(function($){
	
	// Créer un ID sur le conteneur
	document.getElementsByClassName("wpcr3_business")[0].setAttribute("id", "wpcr3_business1");
	
	// Supprimer les éléments inutiles
	//document.getElementsByClassName("wpcr3_dotline")[0].remove();
	$( ".wpcr3_dotline" ).remove();
	$( ".wpcr3_item_name" ).remove();
	$( ".wpcr3_aggregateRating" ).remove();
	$( "#wpcr3_business1 > meta" ).remove();

	

	  $('#wpcr3_business1').hSlider({
	    index: 0, // starting slide
	    arrows: true,
	    dots: false,
	    touch: true,
	    itemsPerSlide: 3,
	    responsive: {
	      767: 2, // 2 items when 767px or below
	      480: 1  // 1 item when 480px or below
	    }
	  });
  
  

});

