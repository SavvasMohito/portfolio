<script lang="ts">
  export let start: string, end: string;

  let convertedDate: string;

  const dateToInternalDate = (start: string, end: string) => {
    start = start.substring(0, 7);
    let d = new Date(start).toLocaleString('en-US', { year: 'numeric', month: 'long' });
    if (end) {
      end = end.substring(0, 7);
      d += ' - ' + new Date(end).toLocaleString('en-US', { year: 'numeric', month: 'long' });
    } else {
      d += ' - Present';
    }
    return d;
  };

  const input = (start, end) => {
    convertedDate = dateToInternalDate(start, end);
  };

  $: input(start, end);
</script>

<small>{convertedDate}</small>

<style lang="scss">
  small {
    font-size: 0.75rem;
    display: block;
    color: #424242;
  }
</style>
