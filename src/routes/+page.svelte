
<script lang="ts">
    let { data, form } = $props();
</script>

<svelte:head>
    <title>Vulnerable Web Hacking (VWH). — Home</title>
    <meta name="description" content="A social network." />
</svelte:head>

<div class="layout">
    <header>
        <a href="/" class="logo">Vulnerable Web Hacking (VWH).</a>

        <nav>
            <a href="/">Home</a>
            <a href="/explore">Explore</a>
            <a href="/login">Login</a>
        </nav>
    </header>

    {#if data.user}
        <div class="account">
            <p>Logged in as @{data.user.username}</p>

            <form method="POST" action="?/logout">
                <button type="submit">Logout</button>
            </form>
        </div>
    {:else}
        <div class="account">
            <a href="/login">Login</a>
            <a href="/register">Register</a>
        </div>
    {/if}

    <main>
        <h1>Your feed.</h1>

        {#if data.user}
            <form method="POST" action="?/createPost">
                <textarea
                    name="content"
                    placeholder="What's happening?"
                    maxlength="5000"
                    required
                ></textarea>

                <button type="submit">Post</button>
            </form>
        {/if}

        {#if form?.error}
            <p class="error">{form.error}</p>
        {/if}

        <section class="feed">
            {#each data.posts as post}
                <article class="post">
                    <div class="post-header">
                        <h3>@{post.username}</h3>
                    </div>

                    <div class="post-preview">
                        <iframe
                            title="Isolated post preview"
                            sandbox="allow-scripts allow-modals"
                            srcdoc={`<!doctype html>
                                <html>
                                    <head>
                                        <meta charset="utf-8">
                                        <meta http-equiv="Content-Security-Policy"
                                            content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'">
                                        <style>
                                            * {
                                                box-sizing: border-box;
                                            }

                                            html, body {
                                                margin: 0;
                                                padding: 0;
                                                font-family: Arial, sans-serif;
                                                font-size: 14px;
                                                line-height: 1.5;
                                                color: #171717;
                                                background: white;
                                            }

                                            body {
                                                overflow-wrap: anywhere;
                                                padding: 2px 0;
                                            }
                                        </style>
                                    </head>
                                    <body>${post.content}</body>
                                </html>
                            `}
                        ></iframe>
                    </div>
                </article>
            {/each}

            {#if data.posts.length === 0}
                <p class="empty">Nothing here yet.</p>
            {/if}
        </section>
    </main>
</div>

<style>
    .layout {
        max-width: 900px;
        margin: 0 auto;
        padding: 24px;
        font-family: Arial, sans-serif;
    }

    header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-bottom: 1px solid #ddd;
        padding-bottom: 20px;
    }

    .logo {
        font-size: 28px;
        font-weight: bold;
        color: black;
        text-decoration: none;
    }

    nav {
        display: flex;
        gap: 20px;
    }

    nav a {
        color: #555;
        text-decoration: none;
    }

    .account {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 20px;
    }

    .account form {
        padding: 0;
        border: none;
    }

    main {
        max-width: 650px;
        margin: 40px auto;
    }

    form {
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding: 20px;
        border: 1px solid #ddd;
        border-radius: 8px;
    }

    textarea {
        resize: vertical;
        min-height: 100px;
        border: none;
        outline: none;
        font: inherit;
    }

    button {
        align-self: flex-end;
        padding: 9px 20px;
        background: #171717;
        color: white;
        border: none;
        border-radius: 5px;
        cursor: pointer;
    }

    .feed {
        margin-top: 20px;
    }

    .post {
        padding: 20px;
        border: 1px solid #ddd;
        border-radius: 8px;
        margin-top: 15px;
        background: white;
    }

    .post-header {
        display: flex;
        justify-content: space-between;
        margin-bottom: 12px;
    }

    .post-header h3 {
        margin: 0;
        font-size: 15px;
    }

    .post-preview {
        width: 100%;
        overflow: hidden;
        background: white;
    }

    .post-preview iframe {
        display: block;
        width: 100%;
        min-height: 120px;
        height: 120px;
        border: none;
        background: white;
    }

    .error {
        color: #c33;
    }

    .empty {
        color: #888;
        text-align: center;
        padding: 40px;
    }
</style>
