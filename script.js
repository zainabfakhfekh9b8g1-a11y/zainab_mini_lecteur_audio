
// ==================================
// 1. GET HTML ELEMENTS
// ==================================

const audioPlayer = document.getElementById("audio-player");

const songTitle = document.getElementById("song-title");
const artistName = document.getElementById("artist-name");

const playBtn = document.getElementById("play-btn");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");

const playlistList = document.getElementById("playlist-list");


// ==================================
// 2. SONG DATA
// ==================================

let songs = [];

let currentSongIndex = 0;


// ==================================
// 3. LOAD SONGS FROM JSON
// ==================================

async function loadSongs() {

    try {

        const response = await fetch("songs.json");

        songs = await response.json();

        displayPlaylist();

        if (songs.length > 0) {
            loadSong(0);
        }

   } catch (error) {

    console.error("Error loading songs:", error);

    songTitle.textContent = "Unable to load songs";
    artistName.textContent = "Please try again later";

    playlistList.innerHTML =
        "<li>Sorry, the playlist could not be loaded.</li>";

    playBtn.disabled = true;
    nextBtn.disabled = true;
    prevBtn.disabled = true;

}

}


// ==================================
// 4. DISPLAY PLAYLIST
// ==================================

function displayPlaylist() {

    playlistList.innerHTML = "";

    songs.forEach((song, index) => {

        const li = document.createElement("li");

        li.textContent = song.title + " - " + song.artist;

        li.addEventListener("click", () => {

            loadSong(index);
            playSong();

        });

        playlistList.appendChild(li);

    });

}


// ==================================
// 5. LOAD A SONG
// ==================================

function loadSong(index) {

    currentSongIndex = index;

    const song = songs[currentSongIndex];

    songTitle.textContent = song.title;
    artistName.textContent = song.artist;
    document.getElementById("album-image").src = song.cover;
    audioPlayer.src = song.src;
    

}


// ==================================
// 6. PLAY SONG
// ==================================

function playSong() {

    if (songs.length === 0) return;

    audioPlayer.play();

    playBtn.textContent = "⏸";

}


// ==================================
// 7. PAUSE SONG
// ==================================

function pauseSong() {

    audioPlayer.pause();

    playBtn.textContent = "▶";

}


// ==================================
// 8. PLAY / PAUSE BUTTON
// ==================================

playBtn.addEventListener("click", () => {

    if (audioPlayer.paused) {

        playSong();

    } else {

        pauseSong();

    }

});


// ==================================
// 9. NEXT SONG
// ==================================

nextBtn.addEventListener("click", () => {

    if (songs.length === 0) return;

    currentSongIndex++;

    if (currentSongIndex >= songs.length) {
        currentSongIndex = 0;
    }

    loadSong(currentSongIndex);
    playSong();

});


// ==================================
// 10. PREVIOUS SONG
// ==================================

prevBtn.addEventListener("click", () => {

    if (songs.length === 0) return;

    currentSongIndex--;

    if (currentSongIndex < 0) {
        currentSongIndex = songs.length - 1;
    }

    loadSong(currentSongIndex);
    playSong();

});


// ==================================
// 11. VOLUME CONTROL
// ==================================

const volumeControl = document.getElementById("volume");

volumeControl.addEventListener("input", () => {

    audioPlayer.volume = volumeControl.value;

});


// ==================================
// 12. START THE PLAYER
// ==================================

loadSongs();
 
// ==================================
// 13. AUDIO PROGRESS
// ==================================

const progressBar = document.getElementById("progress-bar");

const currentTimeDisplay = document.getElementById("current-time");

const durationDisplay = document.getElementById("duration");


// Convert seconds into minutes and seconds

function formatTime(seconds) {

    if (isNaN(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);

    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;

}


// Update progress while playing

audioPlayer.addEventListener("timeupdate", () => {

    if (audioPlayer.duration) {

        const progress =
            (audioPlayer.currentTime / audioPlayer.duration) * 100;

        progressBar.value = progress;

        currentTimeDisplay.textContent =
            formatTime(audioPlayer.currentTime);

    }

});


// Display song duration

audioPlayer.addEventListener("loadedmetadata", () => {

    durationDisplay.textContent =
        formatTime(audioPlayer.duration);

});


// Move through the song using progress bar

progressBar.addEventListener("input", () => {

    if (audioPlayer.duration) {

        audioPlayer.currentTime =
            (progressBar.value / 100) * audioPlayer.duration;

    }

});


// Reset progress when a song ends

audioPlayer.addEventListener("ended", () => {

    nextBtn.click();

});


// Update play button automatically

audioPlayer.addEventListener("pause", () => {

    playBtn.textContent = "▶";

});

audioPlayer.addEventListener("play", () => {

    playBtn.textContent = "⏸";

});

/* =================================
   14. MUSIC ANIMATIONS
================================= */

const musicContainer = document.querySelector(".container");

// Start animations when music plays
audioPlayer.addEventListener("play", () => {
    musicContainer.classList.add("is-playing");
});

// Stop animations when music pauses
audioPlayer.addEventListener("pause", () => {
    musicContainer.classList.remove("is-playing");
});

// Stop animations if music ends
audioPlayer.addEventListener("ended", () => {
    musicContainer.classList.remove("is-playing");
});

