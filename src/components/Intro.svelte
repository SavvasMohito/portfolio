<script lang="ts">
  let sectionElement;
  export const getElement = () => sectionElement;
  import { FirstListItem, FullList } from 'svelte-pocketbase';
</script>

<section class="col-centered container" id="home" bind:this={sectionElement}>
  <div class="col-full">
    <FirstListItem collection="introduction" filter={''} let:record>
      <div class="flex-container">
        <div class="flex-media-obj">
          <img
            src="https://avatars.githubusercontent.com/u/45666401?v=4"
            class="profile-picture"
            alt={record.name}
          />
        </div>
        <div class="flex-fill">
          <h1>
            {record.name}
            <small
              ><svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                style="margin-right: 8px;"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>{record.location}</small
            >
          </h1>
          <div class="social-icons">
            <a
              href="mailto:s.mantzouranidis@gmail.com"
              target="_blank"
              class="social-icon"
              title="Email"
              ><svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path
                  d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                />
                <polyline points="22,6 12,13 2,6" />
              </svg></a
            >
            <a
              href="https://github.com/SavvasMohito"
              target="_blank"
              rel="noreferrer"
              class="social-icon"
              title="GitHub"
              ><svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path
                  d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
                />
              </svg></a
            >
            <a
              href="https://www.linkedin.com/in/savvas-mantzouranidis"
              target="_blank"
              rel="noreferrer"
              class="social-icon"
              title="LinkedIn"
              ><svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path
                  d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
                />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg></a
            >
            <a
              href="https://twitter.com/mantzouranidis"
              target="_blank"
              rel="noreferrer"
              class="social-icon"
              title="Twitter"
              ><svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path
                  d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"
                />
              </svg></a
            >
            <a
              href="https://1drv.ms/b/s!AuRU3yVP-Fx4iSUFK_KhYvPkZXZw"
              target="_blank"
              rel="noreferrer"
              class="cv-button"
              title="View CV"
              >VIEW CV
            </a>
          </div>
        </div>
      </div>

      <h2>Introduction</h2>

      <p>
        I'm Savvas Mantzouranidis, a {new Date(
          new Date().valueOf() - new Date('1999').valueOf(),
        ).getFullYear() - 1970}-year-old software engineer from <strong>Greece.</strong>
        {@html record.description}
      </p>

      <FullList collection="skills" batch={50} query={{ sort: '+order' }} let:records>
        {#each records as item}
          <p>
            <strong>{item.title}:</strong>
            {item.skills}
          </p>
        {/each}
      </FullList>
    </FirstListItem>
  </div>
</section>

<style lang="scss">
  section {
    padding: 14px 8px;

    @media screen and (min-width: 560px) {
      padding: 20px 12px;
    }
  }

  .col-centered {
    grid-column: span 12;
    max-width: 100%;

    @media screen and (min-width: 768px) {
      grid-column: 3/11;
    }

    @media screen and (min-width: 1280px) {
      grid-column: 4/10;
    }
  }

  .col-full {
    grid-column: span 12;
  }
  h1 {
    font-size: 2rem;
    margin-bottom: 8px;
    margin-top: 16px;

    @media screen and (min-width: 450px) {
      font-size: 2.5rem;
    }
    @media screen and (min-width: 997px) {
      font-size: 3rem;
    }

    small {
      display: block;
      font-size: 1.25rem;
      color: #424242;
    }
  }

  h2 {
    font-size: 3.25rem;
    letter-spacing: -0.1rem;
    margin-left: -4px;

    &::after {
      display: block;
      content: '';
      width: 22.5%;
      max-width: 130px;
      height: 2px;
      background: linear-gradient(135deg, #ffa361 0%, #638de0 100%);
      position: relative;
      top: 12px;
      left: 4px;
    }
  }

  .flex-container {
    display: flex;
    flex-flow: row wrap;
  }

  .flex-media-obj {
    flex: 0 0 auto;
    padding: 8px;
    max-width: calc(100% - 16px);
    flex-basis: 100%;
    text-align: center;

    @media screen and (min-width: 560px) {
      max-width: 136px;
      flex-basis: 120px;
    }
  }

  .flex-fill {
    flex: 0 0 auto;
    max-width: 100%;
    flex-grow: 1;
    flex-basis: 0;
    text-align: center;

    @media screen and (min-width: 560px) {
      text-align: left;
      padding-left: 1.25vw;
    }

    a:not(:first-of-type) {
      padding-left: 4px;
    }

    .social-icons {
      display: flex;
      align-content: baseline;
      justify-content: center;
      gap: 0.2rem;

      .cv-button {
        font-weight: 400;
        margin-left: 10px;
      }

      @media screen and (min-width: 560px) {
        justify-content: left;
      }
    }
  }

  .profile-picture {
    width: 120px;
    border-radius: 50%;
    max-width: 100%;
    height: auto;
  }
</style>
