const $song = $(".song");
const $play = $(".playBtn");
const $pause = $(".pauseBtn");
const $forwardBtn = $(".forwardBtn");
const $backwardBtn = $(".backwardBtn");
const $title = $(".title");
const $artImg = $("#artist");
const $artName = $("#name");
const $playSong = $("#playsong");
const $lines = $(".lineChild");
const $progress = $(".line");
const $strt = $("#start");
const $end = $("#end");

const artistNames = [
    'Arijit Singh, Sachin-Jigar and Amitabh Battacharya',
    'Imagine Dragons',
    'Armaan Malik and Thaman S',
    'Ajay Atul and Shreya Ghoshal',
    'Shilpa Rao, Anirudh Ravichander and Ramajogayya Sastry',
    'Lata Mangeshkar and Kumar Sanu',
    'Badshah and Neeti Mohan',
    'Anirudh Ravichander and Alisha Thomas',
    'Dhanush and Anirudh Ravichander'
];
const artistTitle = ['Apna Bana Le', 'Believer', 'Butta-Bomma', 'Chikni Chameli', 'Chuttamalle', 'Tujhe Dekha Tho', 'Bad Boy', 'Donu Donu Donu', 'Psycho', 'Kolavari'];

let x = 0;
let interval;

$backwardBtn.on("click", backward);
$forwardBtn.on("click", forward);
$playSong.on("click", effect);

function effect() {
    if ($song[0].duration === $song[0].currentTime) {
        x += 1;
        console.log(x);
    }
    if (!$play.hasClass('none')) {
        $song[0].play();
        setInterval(prog, 1000);
        setInterval(line, 1000);
        $progress.on("click", (e) => {
            var widthBar2 = (e.offsetX / e.target.clientWidth) * $song[0].duration;
            $song[0].currentTime = widthBar2;
        });
    } else {
        $song[0].pause();
    }
    $play.toggleClass('none');
    $pause.toggleClass('none');
    $artImg.toggleClass('round');
}

function removeEffect() {
    $song[0].pause();
    $song[0].currentTime = 0.01;
    $play.removeClass('none');
    $pause.addClass('none');
    $artImg.removeClass('round');
}

function backward() {
    x -= 1;
    if (x < 0) {
        x = artistNames.length - 1;
    }
    removeEffect();
    songs(x);
}

function forward() {
    x += 1;
    if (x >= artistNames.length) {
        x = 0;
    }
    removeEffect();
    songs(x);
}

function songs(x) {
    $artName.html(artistNames[x]);
    $title.html(artistTitle[x]);
    $artImg.attr('src', `./images/im${x}.jpg`);
    $song.attr('src', `./songs/s${x}.mp3`);
    
    $song.on("loadedmetadata", dur);
}

songs(0);

function dur() {
    let dura = $song[0].duration;
    let sec = Math.floor(dura % 60);
    let min = Math.floor(dura / 60);
    if (sec < 10) {
        sec = `0${sec}`;
    }
    $end.html(`${min}:${sec}`);
}

function prog() {
    let curTime = $song[0].currentTime;
    let minCur = Math.floor(curTime / 60);
    let secCur = Math.floor(curTime % 60);
    if (secCur < 10) {
        secCur = `0${secCur}`;
    }
    $strt.html(`${minCur}:${secCur}`);
}

function line() {
    var widthBar = ($song[0].currentTime / $song[0].duration) * 100;
    $lines.css('width', `${widthBar}%`);
}

const $rangeInput = $(".range input");
const $volume = $("#showVloume");
if ($rangeInput.length) {
    $rangeInput.on("change", (e) => {
        $song[0].volume = parseInt(e.target.value) / 100;
        $volume.html('');
        $volume.append(document.createTextNode(e.target.value));
    });
}



