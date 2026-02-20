(function app() {

  const resumeLists = document.querySelectorAll('.resume-list')
  const resumeBoxs = document.querySelectorAll('.resume-box')
  
  const portfolioLists = document.querySelectorAll('.portfolio-list')
  const portfolioBoxs = document.querySelectorAll('.portfolio-box')


  // Actions along with cube rotation when each navbar is clicked
  

  // Resume section active status manager
  resumeLists.forEach((list, idx) => {
    list.addEventListener('click', () => {
      document.querySelector('.resume-list.active').classList.remove('active') 
      list.classList.add('active')
      
      document.querySelector('.resume-box.active').classList.remove('active') 
      resumeBoxs[idx].classList.add('active')

    })
  });


  // Portfolio section active status manager
  portfolioLists.forEach((list, idx) => {
    list.addEventListener('click', () => {
      document.querySelector('.portfolio-list.active').classList.remove('active') 
      list.classList.add('active')
      
      document.querySelector('.portfolio-box.active').classList.remove('active') 
      portfolioBoxs[idx].classList.add('active')

    })
  });


  // Visibility for contact section during reloading


})();