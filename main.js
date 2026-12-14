$(function () {
  $('#year').text(new Date().getFullYear());
  $('#menu').on('click', function () {
    $('nav').slideToggle(200);
    $(this).attr('aria-expanded', $(this).attr('aria-expanded') !== 'true');
  });
  // Download both PDFs from one button
  $('.download-all').on('click', function () {
    ['Likhita_Resume.pdf', 'Likhita_BioData.pdf'].forEach(function (file, i) {
      setTimeout(function () {
        var a = document.createElement('a');
        a.href = 'assets/' + file;
        a.download = file;
        document.body.appendChild(a);
        a.click();
        a.remove();
      }, i * 500);
    });
  });
  $('#contact').on('submit', function (e) {
    e.preventDefault();
    location.href = 'mailto:' + $(this).data('email') +
      '?subject=' + encodeURIComponent('Portfolio message from ' + $('#n').val()) +
      '&body=' + encodeURIComponent($('#m').val());
  });
});
