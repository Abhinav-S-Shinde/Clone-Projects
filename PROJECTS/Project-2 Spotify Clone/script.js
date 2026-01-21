console.log("lets write the javascript")


// 1 . firstly we are fetching the songs list from client server
// 2 . a.text()converts server reply into plain text and store it in response.
// 3 . then we create a fake <div> element to store/parse the plain text.
// 4 . we get all the elements with <a> tag
// 5 . created array tostore songs list.
// 6 . for loop for storing the songs ending with .mp3
async function getsongs() {
    let a = await fetch("http://127.0.0.1:3000/%5CPROJECTS%5CProject-2%20Spotify%20Clone%5Csongs/")
    let response = await a.text();
    console.log(response)
    let div = document.createElement("div")
    div.innerHTML = response;
    let as = div.getElementsByTagName("a")
    let songs = []
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href.split("/songs/")[1])

        }

    }
    return songs;


}

async function main() {
    let songs = await getsongs();
    console.log(songs)

    let songul = document.querySelector(".songlist").getElementsByTagName("ul")[0]
    for (const song of songs) {
        songul.innerHTML = songul.innerHTML + `<li>${song}</li>`;
        
    }

   const audio = new Audio(songs[0]);
    audio.play();

}
main();
