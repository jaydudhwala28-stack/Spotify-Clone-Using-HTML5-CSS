body {
    font-family: "Montserrat", sans-serif;
    margin: 0;
    background-color: #000;
    color: #fff;
    overflow: hidden;

}

.main {
    display: flex;
    height: 100vh;

}

.sidebar {
    background-color: #000;
    width: 340px;
    border-radius: 1rem;
    margin: 0.5rem;
}

.main-content {
    background-color: #121212;
    flex: 1;
    border-radius: 1rem;
    overflow: auto;
    padding: 0 1.5rem 0 1.5rem;
}

.music-player {
    background-color: black;
    position: fixed;
    bottom: 0;
    width: 100%;
    height: 72px;
}

a {
    text-decoration: none;
    color: white;
}

.nav {
    display: flex;
    flex-direction: column;
    background-color: #121212;
    justify-content: center;
    height: 100px;
    border-radius: 1rem;
    padding: 0.5rem 0.75rem;
}

.nav-option {
    line-height: 2.5rem;
    opacity: 0.7;

}

.nav-option i {
    font-size: 1.25rem;
}

.nav-option a {
    font-size: 1rem;
    margin-left: 1rem;
}

.nav-option:hover {
    opacity: 1;
}

.library {
    background-color: #121212;
    border-radius: 0.6rem;
    height: 100%;
    margin-top: 0.5rem;
    padding: 0.5rem 0.75rem;

}

.options {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.lib-option img {
    height: 1.3rem;
    width: 1.25rem;
    opacity: 0.7;
}

.lib-option img:hover {
    opacity: 1;
}


.icons {
    font-size: 1.15rem;
    display: flex;

}

.icons i {
    opacity: 0.7;
    margin-right: 1rem;
}

.icons i:hover {
    opacity: 1;
}

.options a {
    opacity: 0.7;
    font-size: 1.05rem;
    text-align: center;

}

.options a:hover {
    opacity: 1;
}

.box {
    background-color: #232323;
    height: 8rem;
    border-radius: 0.75rem;
    margin: 1rem 0 1.20rem 0;
    padding: 0.75rem 1rem;
    line-height: 30px;

}

.box-p1 {
    font-size: 1rem;
    font-weight: 600;
}

.box-p2 {
    font-size: 0.75rem;
    opacity: 0.9;
    font-weight: 500;
}

.badge {
    color: black;
    background-color: rgb(249, 247, 247);
    border: none;
    border-radius: 100px;
    padding: 0.25rem 1rem;
    font-weight: 600;
    margin-top: 0.5rem;
    height: 1.80rem;
    width: fit-content;
    opacity: 0.9;
}

.dark-badge {
    background-color: #000;
    color: #fff;
}

.badge:hover {
    opacity: 1;
    font-weight: 700;
}

.main-content {
    flex: 1;
    background-color: #121212;
    height: 100vh;
    color: white;
}

.sticky-nav {
    position: sticky;
    top: 0;
    background-color: #121212;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 0 1rem 0;
}

.sticky-nav img {
    margin-left: 0.75rem;
    opacity: 0.9;
}

.sticky-nav {
    margin-right: 2rem;
}

.nav-item {
    margin-right: 1rem;
}

.nav-item i {
    margin-right: 0.50rem;
}

@media (max-width: 1000px) {
    .hide {
        display: none;
    }
}

.heading {
    margin-right: 1rem;
}

.card {
    background-color: #232323;
    width: 250px;
    color: #fff;
    border-radius: 1rem;
    padding: 1rem;
    margin-top: 12px;
    margin-left: 1.75rem;
    margin-top: 1rem;

}

.card-conatiner {
    display: flex;
    flex-wrap: wrap;

}

.card-img {
    border-radius: 0.5rem;
    width: 100%;

}

.card-title {
    font-weight: 600;
    padding-top: 10px;
    font-size: 21px;

}

.card-info {
    font-weight: 0.2rem;
    opacity: 0.5;
    font-size: 13px;
}

.cards-container2 {
    display: flex;
    flex-wrap: wrap;
    cursor: pointer;
}

.card:hover {
    opacity: 1;
    transition: all 0.3s linear;
}

.heading-2 {
    margin-top: 20px;
}

.cards-container3 {
    display: flex;
    flex-wrap: wrap;
    cursor: pointer;
}

.heading-3 {
    margin-top: 20px;

}


.footer {
    height: 300px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.line {
    width: 95%;
    height: 30%;
    border-top: 1px solid wheat;
    opacity: 0.4;

}

.music-player {
    display: flex;
    justify-content: space-between;
    align-items: center;

}


.album {
    width: 25%;
}

.player {
    width: 50%;
}

.controls {
    width: 25%;
}

.player-control-icon {
    height: 1rem;
    margin-right: 1.75rem;
    opacity: 0.8;

}

.player-controls {
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;


}

.player-control-icon:hover {
    opacity: 1;

}

.playback-bar {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 10px;

}

.progress-bar {
    width: 70%;
    appearance: none;
    background-color: transparent;
    cursor: pointer;
    overflow: visible;
}

.progress-bar::-webkit-slider-runnable-track {
    background-color: #ddd;
    border-radius: 100px;
    height: 0.2rem;
}

.curr-time {
    padding: 0 3.35px 0 3.35px;
    font-size: 13px;
}

.progress-bar::-webkit-slider-thumb {
    appearance: none;
    height: 0.85rem;
    width: 0.90rem;
    background-color: #1bd760;
    border-radius: 50%;
    margin-top: -6px;
}

.image-controls {
    height: 60px;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin: 0.7rem;
    cursor: pointer;
}

.image-controls:hover {
    transform: scale(1.05);
    transition: all 0.3s ease;
}

.card-img2 {
    height: 72px;
    width: 75px;
    border-radius: 4px;
    margin-left: 5px;
}

.song-details {
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.card-title2 {
    font-size: 14px;
    font-weight: 600;
    margin: 0;
    padding: 0;
    margin-top: 5px;
    color: white;
}

.card-info2 {
    font-size: 12px;
    color: #b3b3b3;
    position: absolute;
    margin-top: 50px;
    opacity: 0.8;
}

.card-info2:hover,
.card-title2:hover {
    opacity: 1;
}

.fa-regular .fa-heart {
    display: flex;
}

.ico {
    opacity: 0.7;
    margin-left: 15px;
    padding: 0 0 0 10px;
}

.ico:hover {
    opacity: 1;
}
