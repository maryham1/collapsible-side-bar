const togglebutton = document.querySelector('.toggle_button')
const links = document.querySelectorAll('.link');
const sideBar = document.querySelector('.side_bar')
const ulList = document.querySelector('ul')
const text = document.querySelector('.div_text')


togglebutton.addEventListener('click',function(){
    // togglebutton.classList.add('non_hidden')
   links.forEach(link => link.classList.toggle('non_hidden'))
   sideBar.classList.toggle('expanded_sidebar')
   ulList.classList.toggle('expanded_lineHeight')
   text.classList.toggle('expanded_margin')
})