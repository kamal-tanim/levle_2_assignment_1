
const formatValue = (input:string | number | boolean) => {
    if (typeof input === "string") {
        return input.toUpperCase();
    }
    else if( typeof input === "number"){
        return input*10;
    }
    else if ( typeof input === "boolean"){
        return !input
    }
}



const getLength = (input: string | any[]) => {
    if ( typeof input ==="string"){
    return input.length;
    }   
    else if ( Array.isArray(input)){
        return input.length;
    }
}




class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    getDetails():string{
        return `Name: ${this.name}, Age: ${this.age}`;
    }
}

const person1 = new Person('John Doe', 30);



type items = {
    title: string;
    rating: number;
}

const filterByRating = (item: items[]) => {
    return item.filter(item => {
        return item.rating >= 4
    });
}

const books = [
  { title: 'Book A', rating: 4.5 },
  { title: 'Book B', rating: 3.2 },
  { title: 'Book C', rating: 5.0 },
];


type user = {
    id: number;
    name: string;
    email: string;
    isActive: boolean;

}

const filterActiveUsers = (users: user[]) => {
    return users.filter(user => {
        return user.isActive;
    })
}

const users = [
    { id: 1, name: 'Rakib', email: 'rakib@example.com', isActive: true },
    { id: 2, name: 'Asha', email: 'asha@example.com', isActive: false },
    { id: 3, name: 'Rumi', email: 'rumi@example.com', isActive: true },
];




interface book {
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean;
}


const printBookDetails = (book: book) => {
    const { title, author, publishedYear, isAvailable } = book;
    const availableStatus =
        isAvailable ? 'Yes' : 'No';
    return `Title: ${title}, Author: ${author}, Published: ${publishedYear}, Available: ${availableStatus}`
}

const myBook: book = {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    publishedYear: 1925,
    isAvailable: true,
};



const getUniqueValues = (array1: number[] | string[], array2: number[] | string[]) =>{
    const result : number[] | string[] = [];

    const uniqueNumber = (num : number | string) =>{
        let alreadyExist = false ;
        for ( let i = 0; i< result.length; i++){
            if( result[i] === num){
                alreadyExist = true;
                break;
            }
        }
        if(!alreadyExist){
            result[result.length]= num;
        }
    }

     for (let i = 0; i < array1.length; i++) {
        uniqueNumber(array1[i]);
    }

    for (let i = 0; i < array2.length; i++) {
        uniqueNumber(array2[i]);
    }

    return result;
}

const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];



interface product {
    name: string;
    price: number;
    quantity: number;
    discount?: number;
}

const calculateTotalPrice = (products: product[]) => {
    if (products.length === 0) {
        return;
    }

    return products.map(product => {
        const totalPrice = product.price * product.quantity;
        return product.discount ? totalPrice * (1 - product.discount / 100) : totalPrice;

    })
    .reduce((total, recent)=>{
        return  total + recent
    },0);
}

const products = [
  { name: 'Pen', price: 10, quantity: 2 },
  { name: 'Notebook', price: 25, quantity: 3, discount: 10 },
  { name: 'Bag', price: 50, quantity: 1, discount: 20 },
];