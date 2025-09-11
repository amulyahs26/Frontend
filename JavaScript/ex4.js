function fn4(){
    console.log("Inside self invoking fn")
}

fn4()

 var x = ()=>{
    x = 200
    y = 44
    console.log("Inside arrwo function")
    return x + y

 }

 x()
//arrow func
 var x1 = ( a,b) => a + b
    console.log(x1(20,40))

    var x = new Function("p", "q","return p*q")
    console.log("Function constructor",x(20,40))

    //closure func
function outer(){
    console.log("Inside outer fucntion")
    function inner(){
        console.log("Inside inner function")
    }

    inner()

}
outer()
