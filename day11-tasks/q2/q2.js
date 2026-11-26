// Write a function that receives a user object and prints a card using destructuring with defaults and a multi-line template literal (name, role, city, skills).

const user={
      name:"Sri",
      role:"Trainee",
      city:"Ramnad",
      skills:["HTML","CSS"]
}

function printUserCard(user){
    const {name="Unknown",role="Not specified",city="Not specified", skills=[] }=user;

    const card=`
                Name:${name}
                Role:${role}
                City:${city}
                Skills:${skills}`;

    console.log(card);            
}

printUserCard(user);