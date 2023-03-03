<script>
  import { onMount } from 'svelte';

  let now = new Date(),
    year;

  onMount(() => {
    year = now.getFullYear();
  });
</script>

<footer class="col-full container">
  <div>
    <p>
      Built with SvelteKit, PocketBase, Typescript and Tailwind CSS | Hosted on <a
        href="https://fly.io"
        rel="noopener noreferrer"
        target="_blank">fly.io</a
      > <br />
      Base website template by
      <a href="https://www.chalarangelo.me/" rel="noopener noreferrer" target="_blank"
        >Angelos Chalaris</a
      >
      | Forked and customized by Savvas Mantzouranidis &copy; {year}<br />
      Photo by
      <a
        href="https://www.peakpx.com/en/hd-wallpaper-desktop-nbbai"
        rel="noopener noreferrer"
        target="_blank">Peakpx</a
      >
      | Icons made by
      <a
        href="https://www.flaticon.com/authors/dave-gandy"
        rel="noopener noreferrer"
        target="_blank">Dave Gandy</a
      >
      and <a href="https://www.freepik.com/" rel="noopener noreferrer" target="_blank">Freepik</a>
      from <a href="https://www.flaticon.com/" target="_blank" rel="noreferrer">Flaticon</a>, as
      well as
      <a href="https://twitter.com/colebemis" rel="noopener noreferrer" target="_blank"
        >Cole Blemis</a
      >
      from
      <a href="https://feathericons.com/" rel="noopener noreferrer" target="_blank">Feather</a>
    </p>
  </div>
</footer>

<style lang="scss">
  footer {
    background: linear-gradient(180deg, #f7f7f7 0%, #f0f0f0 100%);
    margin-top: 44px;
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    grid-column-gap: 0.25rem;
    grid-column: span 12;
    padding: 14px 8px;

    @media screen and (min-width: 560px) {
      padding: 20px 12px;
    }

    > div {
      grid-column: span 12;
      max-width: 100%;

      @media screen and (min-width: 768px) {
        grid-column: 3/11;
      }

      @media screen and (min-width: 1280px) {
        grid-column: 4/10;
      }
    }

    p,
    a,
    a:link,
    a:visited {
      font-size: 0.8rem;
      color: #666;
      line-height: 1.4;
    }

    a {
      font-weight: 400;
    }
  }
</style>
