x = 30

if( x > 200){
    console.log("Inside if")
}
else if( x > 40){
    console.log("Inside else if")
}
else{
    console.log("Inside else")
}

switch(x){
    case 10:
        console.log("10")
        break;
    case 20:
        console.log("20")
        break;
    default:
        console.log("default")
}

for(let i = 0; i < 10; i++){
    console.log("Inside for",i)
}

let arr = [10,20,30,40,50]
for(i in arr){
    console.log("Inside for", arr[i])

}

let str = "abcdefg"
 for(i in str){
    console.log("str",str[i])
 }

 obj = {
    "a":1,
    "b":2,
    "c":3
 }

 console.log("obj", obj)

 for(i in obj){
    console.log("obj", obj[i])
 }
 var arr1 = [200,300,400,500]
 for( i of arr1){
    console.log("i",i)
 }

 var obj1 = {
    "a1":200,
    "b1":300,
    "c1":400
 }

//  for(i of obj1){
//     console.log("obj1",i)
//  }

function f2(x){
    console.log("Inside f2".x)
}

var aa = 0
while( aa< 10){
    console.log("Inside while", aa)
    aa = aa + 1
}

do{
    console.log("Inside do while",aa)
    aa++
}while( aa < 5)