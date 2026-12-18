// filter for skills
// $(window).on("load", function() {
//     var t = $(".skill-cloud");
//     t.isotope({
// 	itemSelector: ".skill",
// 	layoutMode: "fitRows",
//         filter: ".all",
// 	animationOptions: {
// 	    duration: 750,
// 	    easing: "linear",
// 	    queue: !1
//         }
//     }), $(".filters a").click(function() {
//         $(".filters .active").removeClass("active");
// 	$(this).addClass("active");

	
//         var i = $(this).attr("data-filter");

// 	t.isotope({
//             filter: i
// 	});

// 	return false;
// });


// filter for skills
// $(window).on("load", function() {
//     var t = $(".skills-cloud");
//     t.isotope({
// 	itemSelector: ".skill",
// 	layoutMode: "fitRows",
//         filter: ".all",
//         animationOptions: {
//             duration: 750,
//             easing: "linear",
//             queue: !1
//         }
//     });

//     $(".filters a").click(function(e) {
// 	e.preventDefault();
	
//         $(".filters .active").removeClass("active");
// 	$(this).addClass("active");

// 	var i = $(this).attr("data-filter");

// 	t.isotope({
//             filter: i,
//             // animationOptions: {
//         //         duration: 750,
//         //         easing: "linear",
//         //         queue: !1
//         //     }
//         // }), !1
// 	});

// 	// return false;
// });


$(".filters a").click(function(e) {
    e.preventDefault();

    $(".filters a").removeClass("active");
    $(this).addClass("active");

    var filter = $(this).attr("data-filter");

    $(".skill").each(function() {
        if (filter === ".all" || $(this).hasClass(filter.substring(1))) {
            $(this).show();
        } else {
            $(this).hide();
        }
    });
});
