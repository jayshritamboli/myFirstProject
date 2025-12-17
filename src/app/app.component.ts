import { Component } from '@angular/core';
import { banks, City1, Country1, courses, Employee, events, Hospital, mobiles, Movie, orders, Product, Student, teachers } from './shared/models/allData';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Angular First Project';
  fruits :Array<string> = ["Apple", "Banana", "Mango", "Orange", "Grapes", "Pineapple"];
  colors :Array<string> = ["Red", "Blue", "Green", "Yellow", "Purple", "Pink"];
  vehicles :Array<string> = ["Car", "Bike", "Bus", "Truck", "Train", "Airplane"];
  countries :Array<string> = ["USA", "Canada", "India", "Australia", "Germany", "France"];
  cities :Array<string> = ["New York", "Toronto", "Mumbai", "Sydney", "Berlin", "Paris"];
  animals :Array<string> = ["Dog", "Cat", "Elephant", "Tiger", "Lion", "Giraffe"];
  days :Array<string> = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  months :Array<string> = ["January", "February", "March", "April", "May", "June"];
  seasons :Array<string> = ["Spring", "Summer", "Autumn", "Winter"];
  sports :Array<string> = ["Soccer", "Basketball", "Tennis", "Cricket", "Baseball", "Hockey"];
  languages :Array<string> = ["English", "Spanish", "French", "German", "Chinese", "Japanese"];

   students :Array<Student> = [
    { id: 1, name: "Rahul", age: 21, city: "Pune", course: "BSc" },
    { id: 2, name: "Priya", age: 22, city: "Mumbai", course: "BCA" },
    { id: 3, name: "Karan", age: 20, city: "Delhi", course: "BA" },
    { id: 4, name: "Neha", age: 23, city: "Indore", course: "MSc" },
    { id: 5, name: "Aarti", age: 21, city: "Nagpur", course: "BCom" }
  ];
  
  employees :Array<Employee> = [
    { id: 1, name: "Amit", age: 28, city: "Mumbai", role: "Developer" },
    { id: 2, name: "Sneha", age: 26, city: "Pune", role: "Tester" },
    { id: 3, name: "Rajiv", age: 30, city: "Delhi", role: "Team Lead" },
    { id: 4, name: "Pooja", age: 27, city: "Nagpur", role: "HR" },
    { id: 5, name: "Neha", age: 25, city: "Bangalore", role: "UI Designer" }
  ];

  
  products:Array<Product> = [
    { id: 1, productName: "Laptop", brand: "HP", price: 62000, stock: 15 },
    { id: 2, productName: "Mobile", brand: "Samsung", price: 55000, stock: 20 },
    { id: 3, productName: "Tablet", brand: "Apple", price: 45000, stock: 10 },
    { id: 4, productName: "Headphones", brand: "Sony", price: 8000, stock: 30 },
    { id: 5, productName: "Keyboard", brand: "Logitech", price: 2500, stock: 40 }
  ];

  
  movies: Array<Movie> = [
    { id: 1, movieName: "Inception", director: "Nolan", year: 2010, rating: 8.8, genre: "Sci-Fi" },
    { id: 2, movieName: "Avatar", director: "Cameron", year: 2009, rating: 7.9, genre: "Fantasy" },
    { id: 3, movieName: "Titanic", director: "Cameron", year: 1997, rating: 7.8, genre: "Romance" },
    { id: 4, movieName: "Interstellar", director: "Nolan", year: 2014, rating: 8.6, genre: "Sci-Fi" },
    { id: 5, movieName: "Gladiator", director: "Scott", year: 2000, rating: 8.5, genre: "Action" }
  ];

  
  countries1: Array<Country1> = [
    { id: 1, country: "India", capital: "New Delhi", currency: "INR", population: "1.4B", continent: "Asia" },
    { id: 2, country: "USA", capital: "Washington DC", currency: "USD", population: "331M", continent: "North America" },
    { id: 3, country: "UK", capital: "London", currency: "GBP", population: "67M", continent: "Europe" },
    { id: 4, country: "Australia", capital: "Canberra", currency: "AUD", population: "26M", continent: "Australia" },
    { id: 5, country: "Canada", capital: "Ottawa", currency: "CAD", population: "38M", continent: "North America" }
  ];

  
  cities1: Array<City1> = [
    { id: 1, city: "Pune", state: "Maharashtra", population: "7M", pincode: 411001, country: "India" },
    { id: 2, city: "Mumbai", state: "Maharashtra", population: "20M", pincode: 400001, country: "India" },
    { id: 3, city: "Delhi", state: "Delhi", population: "18M", pincode: 110001, country: "India" },
    { id: 4, city: "Bangalore", state: "Karnataka", population: "12M", pincode: 560001, country: "India" },
    { id: 5, city: "Chennai", state: "Tamil Nadu", population: "10M", pincode: 600001, country: "India" }
  ];

  
  hospitals:Array<Hospital> = [
    { id: 1, hospitalName: "City Care", beds: 120, doctors: 40, type: "Private", city: "Indore" },
    { id: 2, hospitalName: "Life Line", beds: 200, doctors: 65, type: "Government", city: "Mumbai" },
    { id: 3, hospitalName: "Health Plus", beds: 150, doctors: 50, type: "Private", city: "Pune" },
    { id: 4, hospitalName: "Sunrise", beds: 90, doctors: 30, type: "Private", city: "Nagpur" },
    { id: 5, hospitalName: "Green Valley", beds: 180, doctors: 70, type: "Government", city: "Delhi" }
  ];

  
  teachers:Array<teachers> = [
    { id: 1, name: "Neha", subject: "Maths", experience: 5, qualification: "MSc", city: "Nagpur" },
    { id: 2, name: "Amit", subject: "Science", experience: 8, qualification: "PhD", city: "Pune" },
    { id: 3, name: "Sneha", subject: "English", experience: 4, qualification: "MA", city: "Mumbai" },
    { id: 4, name: "Ravi", subject: "History", experience: 6, qualification: "MA", city: "Delhi" },
    { id: 5, name: "Pooja", subject: "Computer", experience: 3, qualification: "MCA", city: "Indore" }
  ];

  
  orders:Array<orders> = [
    { id: 1, orderNo: "ORD101", amount: 2500, payment: "UPI", status: "Delivered" },
    { id: 2, orderNo: "ORD102", amount: 4500, payment: "Card", status: "Pending" },
    { id: 3, orderNo: "ORD103", amount: 1800, payment: "Cash", status: "Delivered" },
    { id: 4, orderNo: "ORD104", amount: 6200, payment: "UPI", status: "Cancelled" },
    { id: 5, orderNo: "ORD105", amount: 3200, payment: "Card", status: "Shipped" }
  ];

  
  banks:Array<banks> = [
    { id: 1, bankName: "SBI", branch: "MG Road", ifsc: "SBIN0001234", city: "Pune", type: "Public" },
    { id: 2, bankName: "HDFC", branch: "FC Road", ifsc: "HDFC0005678", city: "Mumbai", type: "Private" },
    { id: 3, bankName: "ICICI", branch: "Civil Lines", ifsc: "ICIC0003456", city: "Delhi", type: "Private" },
    { id: 4, bankName: "Axis", branch: "Station Road", ifsc: "UTIB0007890", city: "Nagpur", type: "Private" },
    { id: 5, bankName: "PNB", branch: "Main Market", ifsc: "PUNB0012345", city: "Jaipur", type: "Public" }
  ];


  events:Array<events>  = [
    { id: 1, eventName: "Tech Meetup", date: "20-01-2026", location: "Mumbai", organizer: "JS Group", attendees: 150 },
    { id: 2, eventName: "Startup Pitch", date: "05-02-2026", location: "Pune", organizer: "Startup Hub", attendees: 200 },
    { id: 3, eventName: "Art Exhibition", date: "15-03-2026", location: "Delhi", organizer: "Art Society", attendees: 120 },
    { id: 4, eventName: "Music Concert", date: "25-04-2026", location: "Bangalore", organizer: "Live Music Co", attendees: 500 },
    { id: 5, eventName: "Book Fair", date: "10-05-2026", location: "Chennai", organizer: "Readers Club", attendees: 300 }
  ];

  mobiles:Array<mobiles> = [
    { id: 1, brand: "Samsung", model: "S21", price: 55000, storage: "128GB", camera: "64MP" },
    { id: 2, brand: "Apple", model: "iPhone 13", price: 70000, storage: "128GB", camera: "12MP" },
    { id: 3, brand: "OnePlus", model: "9R", price: 40000, storage: "256GB", camera: "48MP" },
    { id: 4, brand: "Xiaomi", model: "Mi 11", price: 35000, storage: "128GB", camera: "108MP" },
    { id: 5, brand: "Realme", model: "GT", price: 30000, storage: "128GB", camera: "64MP" }
  ];

  courses:Array<courses> = [
    { id: 1, courseName: "JavaScript", duration: "3 Months", level: "Beginner", fees: 5000, mode: "Online" },
    { id: 2, courseName: "React", duration: "2 Months", level: "Intermediate", fees: 6000, mode: "Online" },
    { id: 3, courseName: "Angular", duration: "3 Months", level: "Advanced", fees: 7000, mode: "Offline" },
    { id: 4, courseName: "Node.js", duration: "2 Months", level: "Intermediate", fees: 5500, mode: "Online" },
    { id: 5, courseName: "TypeScript", duration: "1 Month", level: "Beginner", fees: 4000, mode: "Online" }
  ];
}


