$(function () {
  $('[data-toggle="popover"]').popover({
    html: true,
    content: function () {
      return '<img class="img-fluid" width="100px" src="'+$(this).data('img') + '" />';
    }
  })
})

document.querySelectorAll('.news-papers-toggle').forEach(function (toggle) {
  var papers = document.getElementById(toggle.getAttribute('aria-controls'));

  toggle.addEventListener('click', function () {
    var expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    papers.hidden = expanded;
  });
});
