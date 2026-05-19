const article = document.querySelectorAll('.content-article')

article.forEach(el => {
    const head = el.querySelector('.head-article')
    const text = el.querySelector('.text-article')
    const block_article = el.querySelector('.block-icon-article')
    
    el.addEventListener('mouseenter' ,() => {
        el.style.backgroundColor = "#193766"
        head.style.color = "#FFF"
        text.style.color = "#FFFFFF80"
        block_article.style.backgroundColor = "#FFFFFF14"
    })

    el.addEventListener('mouseleave' ,() => {
        el.style.background = "none"
        head.style.color = "#193766"
        text.style.color = "#697B98"
        block_article.style.backgroundColor = "#193766"
    })
})

const links = document.querySelectorAll('#elem-link')

links.forEach(el => {
    const text = el.querySelector('#text-link')
    const img = el.querySelector('#img-link')

    el.addEventListener('mouseenter', () => {
        el.style.backgroundColor = "#3B82F6"
        el.style.boxShadow = "0 30px 60px #3B82F640"
        el.style.borderRadius = "10px"
        text.style.color = "#FFF"
        img.src = "img/arrow-right-light.svg"
    })

    el.addEventListener('mouseleave', () => {
        el.style.backgroundColor = ""
        el.style.boxShadow = ""
        el.style.borderRadius = ""
        text.style.color = ""
        img.src = "img/arrow-right.svg"
    })
})