//
//
// Personal JS
//
//



// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - Plugins

// @codekit-prepend "/plugins/history.js"
// @codekit-prepend "/plugins/imagesloaded.js"



(function ($) {
	'use strict';



	// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - Navigation

	// Global vars
	var navTarget = $('body').attr('data-page-url');
	var docTitle = document.title;
	var History = window.History;

	// State change event
	History.Adapter.bind(window, 'statechange', function () {
		var state = History.getState();
		// console.log(state);

		// Loading state
		$('body').addClass('loading');

		// Load the page
		$('.page-loader').load(state.hash + ' .page__content', function () {

			// Scroll to top
			$('body, html').animate({
				scrollTop: 0
			}, 300);

			// Find transition time
			var transitionTime = 400;

			// After current content fades out
			setTimeout(function () {

				// Remove old content
				$('.page .page__content').remove();

				// Append new content
				$('.page-loader .page__content').appendTo('.page');

				// Set page URL
				$('body').attr('data-page-url', window.location.pathname);

				// Update navTarget
				navTarget = $('body').attr('data-page-url');

				// Set page title
				docTitle = $('.page__content').attr('data-page-title');
				document.title = docTitle;

				// Run page functions
				pageFunctions();

			}, transitionTime);

		});

	});


	// On clicking a link

	if ($('body').hasClass('ajax-loading')) {

		$(document).on('click', 'a', function (event) {

			// Don't follow link
			event.preventDefault();

			// Get the link target
			var thisTarget = $(this).attr('href');

			// If we don't want to use ajax, or the link is an anchor/mailto/tel
			if ($(this).hasClass('js-no-ajax') || /^#/.test(thisTarget) || thisTarget.indexOf("mailto:") >= 0 || thisTarget.indexOf("tel:") >= 0) {

				// Use the given link
				window.location = thisTarget;
			}

			// If link is external
			else if (thisTarget.indexOf('http') >= 0) {

				// Go to the external link
				window.open(thisTarget, '_blank');

			}

			// If link is internal
			else {

				// Change navTarget
				navTarget = thisTarget;

				// Switch the URL via History
				History.pushState(null, docTitle, thisTarget);
			}

		});

	}



	// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - Page load

	function pageFunctions() {


		// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - Show content
		// Show content once the hero image (if any) has loaded
		var showContent = function () {
			$('body').removeClass('loading');
		};

		var $hero = $('.page__content').find('.hero__image');

		if ($hero.length) {
			$hero.imagesLoaded({ background: true }, showContent);
		} else {
			showContent();
		}


	// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - Active links

	// Switch active link states
	$('.active-link').removeClass('active-link');

	$('a[href="' + navTarget + '"]').addClass('active-link');



	// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - Code blocks

	//Add window to codes
	var codeBlocks = $("figure.highlight");
	//Inject TitleBar
	for (var i = 0; i < codeBlocks.length; i++) {
		codeBlocks[i].innerHTML = `
				<div class="titleBar">
					<span class="greenCircle">&nbsp;</span>
					<span class="orangeCircle">&nbsp;</span>
					<span class="redCircle">&nbsp;</span>
				</div>
				<div class="codez">
			`+ codeBlocks[i].innerHTML + "</div>";
	}
	//Round Corners
	codeBlocks.addClass("roundCodeCorners");


	// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - Images

	$('.single p > img').each(function () {
		var thisP = $(this).parent('p');
		$(this).insertAfter(thisP);
		$(this).wrapAll('<div class="image-wrap"></div>');
		thisP.remove();
	});



	// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - Videos

	// For each iframe
	$('.single iframe').each(function () {

		// If it's YouTube or Vimeo
		if ($(this).attr('src').indexOf('youtube') >= 0 || $(this).attr('src').indexOf('vimeo') >= 0) {

			var width = $(this).attr('width');
			var height = $(this).attr('height');
			var ratio = (height / width) * 100;

			// Wrap in video container
			$(this).wrapAll('<div class="video-wrap"><div class="video" style="padding-bottom:' + ratio + '%;"></div></div>');

		}

	});

}

	// Run functions on load
	pageFunctions();


// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - Listing post click

// Click anywhere on the post to go to the link
$(document).on('click', '.post', function () {

	var targetPost = $(this).find('.post__title a').attr('href');

	if ($('body').hasClass('ajax-loading')) {

		// Change navTarget
		navTarget = targetPost;

		// Switch the URL via History
		History.pushState(null, docTitle, targetPost);
	}

	else {
		// Use the given link
		window.location = targetPost;
	}
});



}(jQuery));