const search=document.querySelector(".search");
const BaseURL="https://www.omdbapi.com/";
const title=document.querySelector(".title");
const rating = document.querySelector(".rating");
const year=document.querySelector(".year");
const plot=document.querySelector(".plot");
const msg=document.querySelector(".msg");
const img=document.querySelector(".moviePoster");
const resultCard = document.querySelector(".resultCard");



search.addEventListener("keydown", async function(event){
    if(event.key  === "Enter"){
         if(search.value === ""){
        console.log("Please enter a movie name!");

    }
    else{
    console.log("Movie Searched!");
    const movieName =search.value;
    console.log(search.value);
    try{
    const url=`${BaseURL}?apikey=e709d259&t=${movieName}`;
    let response=await fetch(url);
    let data=await response.json();
    if(data.Response === "False" ){
        msg.textContent="Movie not found!";
        resultCard.style.display = "none";
    }
    else{
        msg.textContent="";
        resultCard.style.display = "flex";
        img.src = data.Poster;
    title.textContent = data.Title;
    rating.textContent = `⭐${data.imdbRating}/10`;
    year.textContent = `Releasing Year: ${data.Year}`;
    plot.textContent = `Plot: ${data.Plot}`;

    search.value="";
    }}
    catch(error){
        msg.innerText="Something went wrong. Please try again."
        console.log(error);
    }
    }
}

});


