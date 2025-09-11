class Car{
    a1 = 200
    constructor(x1, x2){
        console.log("Inside Constructor")
        this.x1 = x1;
        this.x2 = x2
    }
    fna(){
        console.log("inisde fn", this.x1,this.x2,this.a1)
    }
}

let c1 = new Car(10,20)
c1.fna()

console.log("Inside attribute", c1.a1,c1.x1)

class Model extends Car{
    m1 = "MM"
    m2 = 500
    constructor(brand,model){
        super(brand,model)
        console.log("Inside model constrcutor")
    }
        fnb(){
            console.log("inside fnb",this.x1,this.x2,this.a1)
        }
}

var m1 = new Model("Honda", "City")

class NewModel extends Model {
    n1 = 500
    n2 = 7777
    constructor(brand,model){
        super(brand,model)
        console.log("Inside New model constructor")
    }
    fnc(){
        console.log("Inside fnc")
        super.fna()
        super.fnb()
        this.fna()
        this.fnb()
    }
}

var m2 = new NewModel("AA","BB")
m2.fnc()

console.log(m2.a1, m2.m1,m2.n1)