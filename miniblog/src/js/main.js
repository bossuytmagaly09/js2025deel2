// Import our custom CSS
import '../scss/styles.scss'
// Import all of Bootstrap’s JS
import * as bootstrap from 'bootstrap'
async function loadBlogPost() {
    const idInput = document.querySelector("#ex3_post_id");
    const statusBox = document.querySelector("#ex3_status");

    const postCard = document.querySelector("#ex3_post_card");
    const commentsCard = document.querySelector("#ex3_comments_card");

    const titleEl = document.querySelector("#ex3_title");
    const bodyEl = document.querySelector("#ex3_body");

    const commentsList = document.querySelector("#ex3_comments_list");
    const commentsEmpty = document.querySelector("#ex3_comments_empty");

    // Oude content verbergen
    postCard.classList.add("d-none");
    commentsCard.classList.add("d-none");
    commentsList.innerHTML = "";
    commentsEmpty.classList.remove("d-none");

    const postId = idInput.value.trim();

    // Validatie
    if (!postId || isNaN(postId)) {
        statusBox.className = "alert alert-warning";
        statusBox.textContent = "⚠️ Vul een geldig numeriek post ID in.";
        return;
    }

    // Status: laden
    statusBox.className = "alert alert-info";
    statusBox.textContent = "⏳ Bezig met laden...";

    try {
        // POST + COMMENTS PARALLEL LADEN
        const postURL = `https://jsonplaceholder.typicode.com/posts/${postId}`;
        const commentsURL = `https://jsonplaceholder.typicode.com/comments?postId=${postId}`;

        const [postRes, commentsRes] = await Promise.all([
            fetch(postURL),
            fetch(commentsURL)
        ]);

        if (!postRes.ok) throw new Error("Post niet gevonden.");
        if (!commentsRes.ok) throw new Error("Comments niet gevonden.");

        const postData = await postRes.json();
        const commentsData = await commentsRes.json();

        // --- POST TONEN ---
        titleEl.textContent = postData.title;
        bodyEl.textContent = postData.body;
        postCard.classList.remove("d-none");

        // --- COMMENTS TONEN ---
        if (commentsData.length > 0) {
            commentsEmpty.classList.add("d-none");

            commentsList.innerHTML = commentsData
                .map(c => `
                    <li class="list-group-item">
                        <strong>${c.name}</strong><br>
                        <small class="text-muted">${c.email}</small>
                        <p class="mt-2 mb-0">${c.body}</p>
                    </li>
                `)
                .join("");
        }

        commentsCard.classList.remove("d-none");

        // --- ✔️ STATUS MET AANTAL COMMENTS ---
        const count = commentsData.length;
        statusBox.className = "alert alert-success";
        statusBox.textContent = `✔️ Post succesvol geladen (${count} comments)`;

    } catch (err) {
        statusBox.className = "alert alert-danger";
        statusBox.textContent = "❌ Fout: " + err.message;
    }
}

// Button koppelen
document.querySelector("#ex3_btn").addEventListener("click", loadBlogPost);
