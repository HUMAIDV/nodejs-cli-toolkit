async function getJoke(){
    try{
        const response = await fetch("https://v2.jokeapi.dev/joke/Any")

        if (!response.ok) {
            throw new Error(`HTTP Error : ${response.status}: ${JSON.stringify(response)}`)
        }

        const joke = await response.json()

        console.log("\n😂 Random Joke");
        console.log(joke.setup);
        console.log(joke.delivery);

    }catch(error){
        console.log("Error fetching joke : ",error);
    }
}

module.exports = getJoke
