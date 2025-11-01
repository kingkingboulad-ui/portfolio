window.addEventListener('load', () => {
    const btn = document.querySelector('.close');
    const onload = document.querySelector('.onload');
    const body = document.querySelector('body');
    let imgTR = document.querySelector('.content img')


    body.classList.add('blur');


    if (btn && onload) {
        btn.onclick = () => {
            body.classList.remove('blur');
            onload.classList.add('hidden');
        };
    } else {
        console.warn('Element .close or .onload not found');
    }


    const items = document.querySelectorAll('.item');
    items.forEach(item => {
        item.classList.add('show');
    });

    imgTR.classList.add('show')
});
