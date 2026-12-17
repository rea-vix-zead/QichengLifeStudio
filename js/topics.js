const searchBox = document.querySelector('[data-search] input');
for (const button of document.querySelectorAll('[data-query]')) {
    button.addEventListener('click', () => {
        searchBox.value = button.dataset.query;
        searchBox.dispatchEvent(new Event('input', {bubbles: true}));
        searchBox.focus({preventScroll:true});
    });
}
