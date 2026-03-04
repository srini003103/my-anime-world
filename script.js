async function searchAnime() {
  try {
    const searchValue = document.getElementById("search").value;

    if (!searchValue) {
      alert("Please enter anime name");
      return;
    }

    const response = await fetch(`https://api.jikan.moe/v4/anime?q=${searchValue}`);
    const result = await response.json();

    const container = document.getElementById("animeContainer");
    container.innerHTML = "";

    result.data.slice(0, 5).forEach(anime => {
      container.innerHTML += `
        <div class="anime-card">
          <h2>${anime.title}</h2>
          <img src="${anime.images.jpg.image_url}" width="200">
          <p>${anime.synopsis ? anime.synopsis.substring(0,150) : "No description"}...</p>
          <p>⭐ Rating: ${anime.score}</p>
        </div>
      `;
    });

  } catch (error) {
    console.log(error);
    alert("Something went wrong!");
  }
}