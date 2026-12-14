$(function () {
  $('#menu').on('click', function () {
    $('nav').toggleClass('open');
    $(this).attr('aria-expanded', $('nav').hasClass('open'));
  });

  // One click downloads both PDFs
  $('#both').on('click', function () {
    ['Resume', 'Biodata'].forEach(function (type, i) {
      setTimeout(function () {
        const a = document.createElement('a');
        a.href = 'downloads/Likhita_P_Naik_' + type + '.pdf';
        a.download = 'Likhita_P_Naik_' + type + '.pdf';
        document.body.appendChild(a);
        a.click();
        a.remove();
      }, i * 600);
    });
    $('#status').text('Downloading both files. If your browser asks, allow multiple downloads.');
  });

  $('#msg').on('submit', function (e) {
    e.preventDefault();
    const body = $('#tx').val() + '\n\nFrom: ' + $('#nm').val();
    location.href = 'mailto:likhitapnaik@gmail.com?subject=' +
      encodeURIComponent('Message from your website') + '&body=' + encodeURIComponent(body);
  });
});
