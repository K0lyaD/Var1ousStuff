const placeholders = document.querySelectorAll('load[src]');

for (const placeholder of placeholders) {
  const path = placeholder.getAttribute('src');
  const response = await fetch(path);

  if (!response.ok) {
    throw new Error(`Не вдалося завантажити ${path}`);
  }

  placeholder.outerHTML = await response.text();
}
