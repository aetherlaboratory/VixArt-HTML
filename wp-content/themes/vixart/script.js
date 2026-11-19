jQuery(function($) {
    
    $('.search-btn').on('click', function() {
        $('.site-search').removeClass('d-none');
        $('.search-toggle').addClass('d-none');
    });
    
    $('.close-search-btn').on('click', function() {
        $('.site-search').addClass('d-none');
        $('.search-toggle').removeClass('d-none');
    });
    
});