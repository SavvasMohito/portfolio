<script lang="ts">
  import Footer from '../components/Footer.svelte';
  import Header from '../components/Header.svelte';
  import Intro from '../components/Intro.svelte';
  import Section from '../components/Section.svelte';
  import type { PageData } from './$types';
  export let data: PageData;

  interface sectionComponentsType {
    [key: string]: Section;
  }
  let sectionComponents: sectionComponentsType = {};
  let activeSectionId: number = 0;

  const handleScroll = () => {
    const scrollPos =
      document.documentElement.scrollTop + 0.333 * document.documentElement.clientHeight;
    const activeSection = Object.values(sectionComponents)
      .map((s: Section) => {
        const el = s.getElement();
        const visible = el.offsetTop <= scrollPos;
        return [el, visible];
      })
      .reverse()
      .find(([_, visible]) => visible);
    if (!activeSection) return;
    activeSectionId = activeSection[0].id;
  };
</script>

<svelte:head>
  <title>Savvas Mantzouranidis - Software Engineer</title>
  <meta name="description" content="Savvas Mantzouranidis is a Bristol based software engineer." />
  <meta name="author" content="Savvas Mantzouranidis" />
  <meta property="og:title" content="Savvas Mantzouranidis" />
  <meta property="og:type" content="website" />
  <meta
    property="og:description"
    content="Savvas Mantzouranidis is a Bristol based software engineer."
  />
  <meta property="og:image" content="https://avatars2.githubusercontent.com/u/8281875?v=4" />
</svelte:head>

<svelte:window on:scroll={handleScroll} />

{#await data.sectionsData then sectionsData}
  <Header
    sections={['introduction'].concat(sectionsData.map((section) => section.section.name))}
    activeSection={activeSectionId}
  />
  <Intro data={data.introduction} skills={data.skills} />
  {#each sectionsData as section}
    <Section
      photos={data.photos}
      section={section.section}
      data={section.data}
      bind:this={sectionComponents[section.section.name]}
    />
  {/each}
{/await}

<Footer />
