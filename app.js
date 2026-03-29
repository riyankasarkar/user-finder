const user = [
  {
    name: "Amish Patel",
    pic: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGVyc29ufGVufDB8fDB8fHww",
    bio: "Silent chaos in a loud world 🖤🌞 | Not for everyone",
  },
  {
    name: "Riya Sharma",
    pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGVyc29ufGVufDB8fDB8fHww",
    bio: "Dream big, hustle harder ✨",
  },
  
  {
    name: "Rahul Singh",
    pic: "https://plus.unsplash.com/premium_photo-1664536392896-cd1743f9c02c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    bio: "Stay real, stay loyal 🔥",
  },
  {
    name: "Pooja Nair",
    pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    bio: "Smiles, vibes, and good times 😊",
  },
  {
    name: "Vikram Joshi",
    pic: "https://plus.unsplash.com/premium_photo-1671656349322-41de944d259b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    bio: "Work hard in silence 💼",
  },
  {
    name: "Neha Kapoor",
    pic: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    bio: "Elegance is the only beauty 👑",
  },
  {
    name: "Aman Gupta",
    pic: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    bio: "Think less, do more ⚡",
  },
  {
    name: "Ishita Banerjee",
    pic: "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    bio: "Art speaks where words fail 🎨",
  },
  {
    name: "Rohit Yadav",
    pic: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
    bio: "Born to express, not to impress 😎",
  },
  {
    name: "Meera Iyer",
    pic: "https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGVyc29ufGVufDB8fDB8fHww",
    bio: "Peace begins with a smile 🌿",
  },
  {
    name: "Siddharth Jain",
    pic: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cGVyc29ufGVufDB8fDB8fHww",
    bio: "Chasing goals, not people 🎯",
  },
];

// show all the user
//filter user when input their name
//show the filtered users

function showUsers(arr){
    arr.forEach(function(user){
        const card = document.createElement("div");
        card.classList.add("card");

        // Image
        const img = document.createElement("img");
        img.classList.add("bg-img");
        img.src = user.pic;

        // Blurred layer
        const blurLayer = document.createElement("div");
        blurLayer.style.backgroundImage=`url(${user.pic})`;
        blurLayer.classList.add("blurred-layer");

        // Content container
        const content = document.createElement("div");
        content.classList.add("content");

        // Heading
        const heading = document.createElement("h3");
        heading.innerText = user.name;

        // Paragraph
        const para = document.createElement("p");
        para.innerText = user.bio;

        // Append hierarchy
        content.appendChild(heading);
        content.appendChild(para);

        card.appendChild(img);
        card.appendChild(blurLayer);
        card.appendChild(content);

        // Finally add to body or any container
        document.querySelector('.cards').appendChild(card);

        })
}

showUsers(user); //calling

let inp = document.querySelector(".inp");
inp.addEventListener("input",function(){
  let newUsers = user.filter((user)=>{
    return user.name.toLowerCase().startsWith(inp.value.toLowerCase());
  });
  document.querySelector(".cards").innerHTML="";
  showUsers(newUsers);
});