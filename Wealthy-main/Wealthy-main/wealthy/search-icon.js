async function search() {
  const res = await fetch('https://api.iconify.design/search?query=sitting');
  const data = await res.json();
  console.log(data.icons.slice(0, 20));
}
search();
