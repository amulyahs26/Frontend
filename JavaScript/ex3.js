function fn(x1,x2){
    console.log("Inside fn", x1,x2)
}
fn(10,20)
fn(100,300)
fn()
fn("aa",20)
fn(20.99,'a',20)
fn("aa",true)

var x1 = "kkkjjj"
console.log("x1",x1)
x1 = 2000
console.log("x1",x1)

function fn2(x1,x2=10){
    console.log("Inside fn2", x1, x2)
    return x1 + x2
}
console.log("calling fn2(20", fn2(20))

function fn3(...args){
    console.log(args, args[0],args[1],args[2])
}

fn3(10,20,"aa")

function *gen(){
    console.log("0000")
    yield 100;
    console.log("111")
    yield 200;
    console.log("2222")
    yield 300;
    console.log("333333")
}

var x1 = gen();
console.log("Before calling yield")
console.log("yeild1",x1.next().value);
console.log("yeild1",x1.next().value);
console.log("yeild1",x1.next().value);
console.log("yeild1",x1.next());

fn4()
function fn4(){
    console.log("Inside fn4")
}

fn4()

// x(200,300) it does not work as hoisting which means it works for only function but here u have assigned it to varibale thst why it did't work
var x = function(x1,x2){
    console.log("annonymous fn",x1,x2)
}
x(10,20)

