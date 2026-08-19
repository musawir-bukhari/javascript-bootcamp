// console.log("Hello World");
// console.log(5+5);
// let name = "Musawir";
// const pi = 3.14;
// console.log(pi);


// let a = 10;
// let b = 5;

// console.log(a/b);
// console.log(a.b);
// console.log(a+b);
// console.log(a-b);
// console.log(10===10);
// console.log(10===5);

// let age = 20;
// console.log(age > 18 && age < 60);
// console.log(age < 10 || age > 18);
// console.log(!(age > 18));

// let number = -5;
// if(number > 0){
//     console.log("Positive number");
// }
// else{
//     console.log("Negative Number");
// }

// let age1 = 18;
// if(age1>=18){
//     console.log("Adult");
// }
// else{
//     console.log("Not Adult");
// }  

// let m=85;
// if(m>=90){
//     console.log("Grade A");
// }
// else if(m>=80 || m<90){
//     console.log("Grade B");
// }
// else if(m>=70 || m<80){
//     console.log("Grade C");
// }

// let n=10;
// if(n%2===0){
//     console.log("Even");
// }
// else{
//     console.log("Odd");
// }

for(let i=1; i<=20; i++){
    console.log(i);
}

for(let j=1; j<=20; j++){
    if(j%2===0){
        console.log(j);
    }
}

let k=10;

while(k>=1){
    console.log(k);
    k--;
}

for(let l=1; l<=15; l++){
    if(l%2===0){
        console.log( l +" " + "is" + " "+  "Even Number");
    }
    else{
        console.log( l + " " + "is" + " "+ "Odd Number");
    }
}

for(let m=1; m<=30; m++){
    if(m%3===0 && m%5===0){
        console.log("FizzBuzz");
    }
    else if(m%3===0){
        console.log("Fizz");
    }
    else if(m%5===0){
        console.log("Buzz");
    }
    else{
        console.log(m);
    }
}
