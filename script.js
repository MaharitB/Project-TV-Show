// You can edit ALL of the code here

const state = {
  allEpisodes: [],
  searchTerm: "",
};

function setup() {
  const url = "https://api.tvmaze.com/shows/82/episodes";
  const fetchFilms = async () => {
    try {
      showMessage("Please wait while we load...", "loading");
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("failed to fetch data");
      }
      const films = await response.json();
      state.allEpisodes = films;
      populateSelector();
      render();
      showMessage("Film successfuly loaded", "success");
    } catch (error) {
      showMessage("An error occured while loading.Please try again", "error");
      console.error(error);
    } finally {
    }
  };
  fetchFilms();
}

const rootElem = document.getElementById("root");
const episodeCard = document.getElementById("episodes-template");
const searchInput = document.getElementById("search-item");
const episodesCount = document.getElementById("episode-count");
const episodeSelector = document.getElementById("episode-selector");

function makePageForEpisodes(episodeList) {
  const filmCard = episodeCard.content.cloneNode(true);

  filmCard.querySelector(".episode-title").textContent =
    `${episodeList.name} - ${formatEpisodeCode(episodeList)}`;

  const imgMedium = filmCard.querySelector(".episode-image");
  imgMedium.src = episodeList.image.medium;
  imgMedium.alt = episodeList.name;

  filmCard.querySelector(".episode-summary").innerHTML = episodeList.summary;

  filmCard.querySelector(".episode-card").id = episodeList.id;

  return filmCard;
}

function render() {
  const filterEpisodes = state.allEpisodes.filter(function (episode) {
    return (
      String(episode.name)
        .toLowerCase()
        .includes(state.searchTerm.toLowerCase()) ||
      String(episode.summary)
        .toLowerCase()
        .includes(state.searchTerm.toLowerCase())
    );
  });

  episodesCount.textContent = `Displaying ${filterEpisodes.length}/${state.allEpisodes.length} episodes`;

  const filmCards = filterEpisodes.map(makePageForEpisodes);
  rootElem.replaceChildren(...filmCards);
}

searchInput.addEventListener("input", function () {
  state.searchTerm = searchInput.value;
  render();
});

episodeSelector.addEventListener("change", function () {
  searchInput.value = "";
  state.searchTerm = "";

  render();

  const selectedEpisode = document.getElementById(episodeSelector.value);

  if (selectedEpisode) {
    selectedEpisode.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }
});

function populateSelector() {
  const options = state.allEpisodes.map(function (episode) {
    const option = document.createElement("option");
    console.log(option.value);
    option.value = episode.id;
    option.textContent = `${formatEpisodeCode(episode)} - ${episode.name}`;

    return option;
  });

  episodeSelector.append(...options);
}

function formatEpisodeCode({ season, number }) {
  const paddedSeason = String(season).padStart(2, "0");
  const paddedNumber = String(number).padStart(2, "0");

  return `S${paddedSeason}E${paddedNumber}`;
}

function showMessage(message, type) {
  let popupTimer;
  const popUp = document.getElementById("status-popup");
  if (!popUp) {
    clearTimeout(popupTimer);
  }

  popUp.className = type;
  popUp.textContent = message;
  popUp.style = "block";
  if (type === "success") {
    popupTimer = setTimeout(() => {
      popUp.style.display = "none";
    }, 1000);
  }
}
window.onload = setup;
