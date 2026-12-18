<script lang="ts">
    let { form } = $props();
</script>

<h1>Welcome back.</h1>

<form method="POST">
    <input name="username" placeholder="Username" required />
    <input name="password" type="password" placeholder="Password" required />

    {#if form?.error}
        <p>{form.error}</p>
    {/if}

    <button type="submit">Login</button>
</form>

<a href="/register">Create an account</a>