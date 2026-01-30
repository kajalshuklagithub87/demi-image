

let stuObj = {
    fname: "Sachin",
    city: "fairdabad"
}

function intro(lname){

    // console.log(this.fname + " " + lname);
    console.log(`${this.fname} ${lname}`);

}


let fc = intro.bind(stuObj, "Singh");

console.log(fc());
