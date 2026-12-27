const musicStatus = document.querySelector("#music-status");
const list = document.querySelector("#recent-listens");

fetch("https://api.listenbrainz.org/1/user/om3ga6400/listens?count=5")
    .then((response) => {
        if (!response.ok) throw new Error(response.status);
        return response.json();
    })
    .then(({ payload: { listens } }) => {
        list.replaceChildren(
            ...listens.map(({ track_metadata: track }) => {
                const item = document.createElement("li");
                item.textContent = `${track.artist_name} - ${track.track_name}`;
                return item;
            }),
        );
        musicStatus.textContent = listens.length ? "" : "No recent listens found.";
    })
    .catch((error) => (musicStatus.textContent = `ListenBrainz error: ${error.message}`));
