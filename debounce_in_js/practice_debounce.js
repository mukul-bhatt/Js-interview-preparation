// implementing debouncing in js




function debounce(fn, delay){


    let timeout;

    return function (...args){
   
        clearTimeout(timeout);
        timeout = setTimeout(()=>fn.apply(this, args), delay);
    }

}


// function debounce(func, duration) {
//     let timeout
  
//     return function (...args) {
//       const effect = () => {
//         timeout = null
//         return func.apply(this, args)
//       }
  
//       clearTimeout(timeout)
//       timeout = setTimeout(effect, duration)
//     }
//   }
  


function todo(name="mukul"){
    console.log("namastey " + name);
}

const debouncedSearch = debounce(todo, 3000);
debouncedSearch("m");
debouncedSearch("mu");
debouncedSearch("muk");
debouncedSearch("muku");
debouncedSearch("mukul");



