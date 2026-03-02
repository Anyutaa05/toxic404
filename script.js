const video = document.querySelector('.character-video');

document.body.addEventListener('click', () => {
    if (video.muted) {
        video.muted = false;
        video.play();
    }
});
