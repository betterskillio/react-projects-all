// primitive types - number , string, boolean
// complex - objects, arrays
// function types, parameters

// primitive types

let age: number = 14; 

let userName: string | string[];
userName = "Max";
userName = ["Rizwan", "Ahmed"]

let isStudent: boolean;

isStudent = true;

// complex - objects, arrays

let hobbies: string[];

hobbies = ["cricket", "fishing"]

let digits: number[];
digits = [1,3,5,78];

// type alias

type Person = {
    name: string;
    age: number;
}

let stud: Person;

stud = {
    name: "John",
    age: 32,
}

let people: Person[];

people = [
    {
        name: "MAxwell",
        age: 25
    },
    {
        name: "Rodwell",
        age: 20
    }
]


// Type Inference

let course: string | number = 'Frontend development with react'

course = 135748



// function & type

function add(a: string, b: string){
    return a + b;
}

function printout(value: any) {
    console.log(value)
}


// Generics 

function insertAtStart<T>(array: T[], value: T) {
    const newArray = [value, ...array];
    return newArray;
}

const demoArray = [1,2,3]; 

const updated = insertAtStart(demoArray, 30); 

const stringArray = insertAtStart(["a", "b", "c"], "GB")

// [30, 1, 2, 3]

stringArray[0].split('')




















