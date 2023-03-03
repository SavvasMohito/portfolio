<script lang="ts">
  import Splash from './Splash.svelte';
  import Nav from './Nav.svelte';

  export let sections: string[];
  export let activeSection;
</script>

<header>
  <Splash />
</header>

<Nav {sections} {activeSection} />

<style>
  header {
    max-width: 100%;
    height: 100vh;
    overflow-x: hidden;
    display: flex;
    justify-content: center;
    grid-column: span 12;
  }
</style>
