
const className = "expended";


window.onload = () =>{
    const button = document.getElementById('expend-chevron');
    const element = document.getElementById('right-column');
    const title = document.getElementById('right-title');
    const overview = document.getElementById('overview');
    const task = document.getElementById('task-managment');
    button.addEventListener('click', () => {
        if (element.classList.contains(className)) {
            element.classList.remove(className);
            title.classList.remove("d-block");
          }
          else{
            element.classList.add(className);
            title.classList.add("d-block");
          }
        
      });
      loadDashBorad();

      
    //   const accordianChild = document.getElementById('accordian');
    
   

/////
      
    
}
  
const accordianClass = "expend-accordian"
function accordian (id) {
  const accordianbtn = document.getElementById(id);

  if (accordianbtn.classList.contains(accordianClass)) {
      accordianbtn.classList.remove(accordianClass);
      console.log("fi enter")
    }
    else{
      accordianbtn.classList.add(accordianClass);
      console.log("else enter")
    }
  
};


 