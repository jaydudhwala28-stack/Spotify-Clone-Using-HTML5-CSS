# Spotify-Clone-Using-HTML5-CSS
Spotify-inspired music player interface created with HTML5 and CSS, showcasing responsive layouts and modern UI design.
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" href="logo.png">
    <title>Spotify - Web Player: Music for everyone</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css">
    <link rel="stylesheet" href="spotifyclone.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css"
        integrity="sha512-2SwdPD6INVrV/lHTZbO2nodKhrnDdJK9/kg2XD1r9uGqPo1cUbujc+IYdlYdEErWNu69gVcYgdxlmVmzTWnetw=="
        crossorigin="anonymous" referrerpolicy="no-referrer" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
        rel="stylesheet">
</head>

<body>
    <div class="main">
        <div class="sidebar">
            <div class="nav">
                <div class="nav-option" style="opacity: 1;">
                    <i class="fa-solid fa-house"></i>
                    <a href="#">Home</a>
                </div>
                <div class="nav-option">
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <a href="#">Search</a>
                </div>
            </div>
            <div class="library">
                <div class="options">
                    <div class="lib-option nav-option" style="opacity: 1;">
                        <img src="library_icon.png" alt="library icon">
                        <a href="#">Your Library</a>
                    </div>
                    <div class="icons">
                        <i class="fa-solid fa-plus"></i>
                        <i class="fa-solid fa-arrow-right"></i>

                    </div>
                </div>
                <div class="lib-boxes">
                    <div class="box">
                        <div class="box-p1">Create your first playlist</div>
                        <div class="box-p2">It's easy, we"ll help you </div>
                        <button class="badge">Create playlist</button>
                    </div>
                </div>
                <div class="lib2-boxes">
                    <div class="box">
                        <div class="box-p1">Let's find some podcasts to follow</div>
                        <div class="box-p2">We"ll keep you updated on new episodes </div>
                        <button class="badge">Browse podcasts</button>
                    </div>
                </div>
            </div>
        </div>
        <div class="main-content">
            <div class="sticky-nav">
                <div class="nav-icons">
                    <img src="backward_icon.png">
                    <img src="forward_icon.png" class="hide">
                </div>
                <div class="sticky-nav-icons">
                    <button class="badge nav-item">Explore Premium</button>
                    <button class="badge nav-item dark-badge"><i class="fa-solid fa-download"></i>Install App </button>
                    <i class="fa-solid fa-user nav-item"></i>

                </div>
            </div>

            <h4 class="heading">Recently played</h4>
            <div class="cards-container">
                <div class="card">
                    <img class="card-img" src="card1img.jpeg">
                    <p class="card-title">Top 50 - Global</p>
                    <p class="card-info">Your daily updates of the most played tracks...</p>
                </div>
            </div>


            <h4 class="heading-2">Trending now near you</h4>
            <div class="cards-container2">
                <div class="card">
                    <img class="card-img" src="card2img.jpeg">
                    <p class="card-title">Mahiye Jinna Sohna</p>
                    <p class="card-info">Darshan Raval</p>
                </div>
                <div class="card">
                    <img class="card-img" src="card3img.jpeg">
                    <p class="card-title">Mere Paas Tum Ho</p>
                    <p class="card-info">Silent Ocean</p>
                </div>
                <div class="card">
                    <img class="card-img" src="card4img.jpeg">
                    <p class="card-title">NAA READY</p>
                    <p class="card-info">LEO</p>
                </div>
                <div class="card">
                    <img class="card-img" src="bgimage.jpg">
                    <p class="card-title">Alberta lake</p>
                    <p class="card-info">Beautiful lake view...</p>
                </div>
            </div>

            <h4 class="heading-3">Featured Charts</h4>
            <div class="cards-container3">
                <div class="card">
                    <img class="card-img" src="card5img.jpeg">
                    <p class="card-title">Top Songs - Global</p>
                    <p class="card-info">Your weekly updates of the most played tracks right...</p>
                </div>
                <div class="card">
                    <img class="card-img" src="card6img.jpeg">
                    <p class="card-title">Top Songs - India</p>
                    <p class="card-info">Your weekly updates of the most played tracks right...</p>
                </div>
                <div class="card">
                    <img class="card-img" src="card1img.jpeg">
                    <p class="card-title">Top 50 - Global</p>
                    <p class="card-info">Your daily updates of the most played tracks...</p>
                </div>
                <div class="card">
                    <img class="card-img" src="card5img.jpeg">
                    <p class="card-title">Top Songs - Global</p>
                    <p class="card-info">Your weekly updates of the most played tracks right...</p>
                </div>
            </div>
            <div class="footer">
                <div class="line">
                </div>
            </div>
        </div>
        <div class="music-player">
            <div class="image-controls">
                <img class="card-img2" src="card2img.jpeg">
                <div class="song-details">
                    <p class="card-title2">Mahiye Jinna Sohna</p><br>
                    <p class="card-info2">Darshan Raval</p>
                </div>
                <div class="ico">
                    <i class="fa-regular fa-heart"></i>
                    <i class="fa-solid fa-table"></i>
                </div>
            </div>
            <div class="player">
                <div class="player-controls">
                    <img src="player_icon1.png" class="player-control-icon">
                    <img src="player_icon2.png" class="player-control-icon">
                    <img src="player_icon3.png" class="player-control-icon"
                        style="opacity: 1; height: 2rem; transition: all 0.3s linear;">
                    <img src="player_icon4.png" class="player-control-icon">
                    <img src="player_icon5.png" class="player-control-icon">
                </div>
                <div class="playback-bar">
                    <span class="curr-time"> 00.00 </span>
                    <input type="range" min="0" max="100" class="progress-bar" step="1">
                    <span class="curr-time"> 3.33 </span>
                </div>
            </div>
            <div class="controls"></div>
        </div>
    </div>
</body>

</html>
