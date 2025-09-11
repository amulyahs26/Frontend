var person = new Object()

person.name = "Amulya"
person.age = 22
person.address = "add"

console.log(person)
console.log(person.name)

x2 = {}
x2.att1 = 30
x2.attr2 = "New attr"
x2.attr3 = 90
x2.attr4 = 70
console.log(x2)

x3 = {}
x3['a'] = 90
x3['b'] = 80

console.log("object", x3)

function Emp(fname,lname,age){
    this.fname = fname;
    this.lname = lname;
    this.age = age
    this.fullname = function(){
        return this.fname + this.lname
    }
}

var emp1 = new Emp("Amulya","H S",22)
var emp2 = new Emp("Surabhi", "HS", 25)

console.log(emp1,emp1.fname,emp1.attr4,Emp.attr4)
console.log(emp2)
console.log(emp1.fullname())

var person ={
    name:"Amulya",
    age: 40,
    address:{
        flat: "A52",
        society: "Society1",
        country: "India"
    },
    fn:function(){
        console.log("Inside fn");
        return 20000
    }
}

console.log(person)
console.log(person.fn())
