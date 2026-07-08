let btn = document.querySelector("button");
let para = document.querySelector("p");

async function getJokes(){


try{

    let response= await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent",
        {
            method:"POST",
            headers:{
                'Content-Type':"application/json",
                'X-goog-api-key':'AQ.Ab8RN6JDx-PjG7jyvAYVtZ-IstHKVkXV1IFALs5CTskcL4U7sg'
           },

            body:JSON.stringify({

           contents:[
                      
            {
              parts:[

                {text:`Generate a  random short joke under 10 words.`}
              ]

              }
]
 })
})

let data = await response.json()
if(data.candidates  && data.candidates.length>0){

    para.innerText= data.candidates[0].content.parts[0].text;
    console.log(data);

}



} 
catch(error){

    para.innerText="something went wrong"
}

}

btn.addEventListener("click", getJokes);



