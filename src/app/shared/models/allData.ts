
export interface Student {
    id: number;
    name: string;
    age: number;
    city: string;
    course: string;
}

export interface Employee {
    id: number;
    name: string;
    age: number;
    city: string;
    role: string;
}
export interface Product {
    id: number;
    productName: string;
    brand: string;
    price: number;
    stock: number;
}
export interface Movie {
    id: number;
    movieName: string;
    director: string;
    year: number;
    rating: number;
    genre: string;
}
export interface Country1 {
    id: number;
    country: string;
    capital: string;
    currency: string;
    population: string;
    continent: string;
}
export interface City1 {
    id: number;
    city: string;
    state: string;
    population: string;
    pincode: number;
    country: string;
}       
export interface Hospital {
    id: number;
    hospitalName: string;
    beds: number;
    doctors: number;
    type: string;
    city: string;
}
export interface teachers{
    id: number;
    name: string;
    subject: string;
    experience: number;
    city: string;
    qualification: string;
}
export interface orders {
    id: number;
    orderNo: string;
    amount: number;
    payment: string;
    status: string;
}
export interface banks {
    id: number;
    bankName: string;
    branch: string;
    ifsc: string;
    city: string;
    type: string;
}
export interface events {
    id: number;
    eventName: string;
    date: string;
    location: string;
    attendees: number;
    organizer: string;
}
export interface mobiles{
    id: number;
    brand: string;
    model: string;
    price: number;
    camera: string;
    storage: string;
}   
export interface courses{
    id: number;
    courseName: string;
    duration: string;
    fees: number;
    level: string;
    mode: string;       
}   