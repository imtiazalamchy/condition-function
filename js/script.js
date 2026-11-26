let age = 26

if (age<=0 || age>120){
    console.log("Invalid! Please put your correct age"); }
else if (age>=0 && age<=2) {
    console.log("Baby"); } 
else if (age>=3 && age<=12) {
    console.log("Child"); } 
else if (age>=13 && age<=19) {
    console.log("Teenager"); } 
else if (age>=20 && age<=39) {
    console.log("Young Adult"); } 
else if (age>=40 && age<=59) {
    console.log("Middle-Aged Adult"); } 
else {
    console.log("Senior Citizen");
}


// function welcomeBot(name) {
//     console.log(`স্বাগতম ${name}, দারাজে কেনাকাটা করার জন্য ধন্যবাদ!`);
// }
// welcomeBot("Imtiaz")
// welcomeBot("Alam")
// welcomeBot("Chowdhury")