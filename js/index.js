(async () => {
    await loadSlim(tsParticles);

    await tsParticles.load({
        id: "tsparticles",
        options: {
            fullScreen: { enable: false },
            background: { color: "#1e1e2e" },
            particles: {
                size: { value: 1.5 },
                number: { value: 150 },
                links: { enable: true, distance: 150, opacity: 0.5 },
                move: { enable: true, speed: 1 },
                paint: { color: "#cba6f7" },
            },
        },
    });
})();
