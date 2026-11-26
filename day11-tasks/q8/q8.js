const user = {
  name: "Asha",
  address: {
    city: "Chennai"
  }
};

Object.freeze(user);

user.name = "Ravi";          
user.address.city = "Madurai"; 

console.log(user);
