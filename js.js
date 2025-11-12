/*

const numbers = [1, 2, 3, 4, 5]
const [a, b, c, ...rest] = numbers;
console.log(rest);


const numbers = ["Petya", "Vasya", "Roma", "Lucy", "Dima"];

const [Petya, Vasya, ...a] = numbers;
console.log(a);

*/

/*
const users = ["Petya", "Vasya", "Roma", "Lucy", "Dima"];
//   0: Petya
//   key: value

// console.log(users[2]); // Roma

const user ={
    id: 1,
    firstname: "Matvey", // propperty
    // key    : // value
    email: "veganblyouburger@gmail.com"
}

console.log(user.firstname); // Matvey
console.log(user["email"]); // емайл это ключ и он передается только так 

// const perem = "firstname"
// console.log(user[perem]) 

const vegan = "id"

console.log(user[vegan]);
*/

/* скорее всего не правильно
const firstname = prompt("введите имя");
const email = prompt("введите емейл");

const numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

function crateUser(firstname,email){
        if(email.includes('.')){
        return {
            isValid: false
        }
    };
        if(email.includes('@')){
        return {
            isValid: false
        }
    };
        if(firstname.includes('numbers')){
        return {
            isValid: true
        }
    };
       if(email.includes('')){
        return {
            isValid: true
        }
    };
       if(firstname.includes('')){
        return {
            isValid: true
        }
    };
    return({
        firstname,
        email,
    });
    
}

crateUser(firstname,email);

*/












