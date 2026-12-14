async function requireAuth() {
    const { data, error } = await supabaseClient.auth.getUser();

    if (error || !data.user) {
        window.location.replace("../index.html");
        return;
    }

    document.querySelector("main").hidden = false;
}

requireAuth();