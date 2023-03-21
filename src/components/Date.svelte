<script lang="ts">
  export let start: string, end: string;

  let convertedDate: string;

  const dateToInternalDate = (start: string, end: string) => {
    let d = '';
    if (start)
      start = new Date(start.substring(0, 7)).toLocaleString('en-US', {
        year: 'numeric',
        month: 'long',
      });
    if (end)
      end = new Date(end.substring(0, 7)).toLocaleString('en-US', {
        year: 'numeric',
        month: 'long',
      });
    if (start && !end) {
      d = start + ' - Present';
    } else if (!start && end) {
      d = end;
    } else if (start && end) {
      d += start + ' - ' + end;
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
