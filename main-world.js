let lastTrack = "";

setInterval(() => {
    let metadata = navigator.mediaSession.metadata;

    let track = `${metadata.title} ${metadata.artist} ${metadata.album}`

    if(track === lastTrack) return;

    lastTrack = track;

    window.postMessage({
        action: "metadata",
        metadata: !metadata ? null : {
            title: metadata.title,
            artist: metadata.artist,
            album: metadata.album,
            artwork: metadata.artwork[metadata.artwork.length - 1].src
        }
    }, "*");

}, 1000);