onLoad();
onAsyncLoad();

function onLoad(){}
async function onAsyncLoad(){
    document.getElementById("commit").textContent = "Last Commit: " + await getGithubCommit("https://api.github.com/repos/Manganosl/NotePulse-Engine/commits");
}

// He tenido que aprender que es una async solo por lo de [object Promise]
async function getGithubCommit(repo){
    try {
        const res = await fetch(repo);
        if (!res.ok) return null;

        const commits = await res.json();
        return commits?.[0]?.sha.slice(0, 7) ?? null;
    } catch {
        return null;
    }
}
