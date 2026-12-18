<script lang="ts">
    let { form } = $props();
</script>

<h1>Create an account</h1>

<form method="POST">
    <input name="username" placeholder="Username" required />
    <input name="email" type="email" placeholder="Email" required />
    <input name="password" type="password" placeholder="Password" required minlength="12" />

    {#if form?.error}
        <p>{form.error}</p>
    {/if}

    <button type="submit">Register</button>
</form>

<a href="/login">Already have an account?</a>