$(document).ready(function() {
    // Hover effect is handled by CSS (see style.css)

    // Click on thumbnail
    $('.thumbnail').click(function() {
        let newSrc = $(this).attr('src');
        let newAlt = $(this).attr('alt');
        $('#large').attr('src', newSrc);
        $('#photo-title').text(newAlt);
    });

    // Click on large image to open in new window
    $('#large').click(function() {
        let largeSrc = $(this).attr('src');
        window.open(largeSrc, '_blank');
    });
});
