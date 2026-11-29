const items = document.querySelectorAll('li.item');
console.log(items.length);
for (const item of items) {
  const title = item.querySelector('h2');
  console.log(title.textContent);
  const list = item.querySelectorAll('li');
  console.log(list.length);

  const categories = item.querySelectorAll('ul');
  for (const categorie of categories) {
    categorie.classList.add('categorie');
  }
}
