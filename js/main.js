$(function () {
  // Remember dark/light theme
  try { if (localStorage.getItem('theme') === 'dark') $('body').addClass('dark'); } catch (e) {}
  $('#themeBtn').on('click', function () {
    $('body').toggleClass('dark');
    try { localStorage.setItem('theme', $('body').hasClass('dark') ? 'dark' : 'light'); } catch (e) {}
  });

  // Highlight current page link
  var page = location.pathname.split('/').pop() || 'index.html';
  $('nav a[href="' + page + '"]').addClass('active');

  // Animate skill bars from data-level
  $('.bar i').each(function () {
    $(this).animate({ width: $(this).data('level') + '%' }, 900);
  });

  // Contact form validation
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    var ok = true;
    $('.err').text('');
    var name = $.trim($('#name').val()), email = $.trim($('#email').val()), msg = $.trim($('#msg').val());
    if (name.length < 2) { $('#nameErr').text('Enter your name.'); ok = false; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { $('#emailErr').text('Enter a valid email address.'); ok = false; }
    if (msg.length < 10) { $('#msgErr').text('Write at least 10 characters.'); ok = false; }
    if (ok) { $('#result').text('Thanks, ' + name + '. Your message is ready to send.').hide().fadeIn(300); this.reset(); }
  });
});
