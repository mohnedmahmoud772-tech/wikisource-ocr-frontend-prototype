const mockPages = [
  { pageNumber: 1, text: "This is the converted text of page 1." },
  { pageNumber: 2, text: "This is the converted text of page 2." },
  { pageNumber: 3, text: "This is the converted text of page 3." }
];

document.getElementById('start-ocr').addEventListener('click', () => {
  const selectedPages = Array.from(document.querySelectorAll('#page-selection input:checked'))
                             .map(cb => parseInt(cb.value));
  if (selectedPages.length === 0) {
    alert("Please select at least one page.");
    return;
  }

  document.getElementById('loader').style.display = 'block';
  document.getElementById('results').innerHTML = "";

  setTimeout(() => {
    document.getElementById('loader').style.display = 'none';
    selectedPages.forEach(pageNum => {
      const page = mockPages.find(p => p.pageNumber === pageNum);
      const div = document.createElement('div');
      div.innerHTML = `<h3>Page ${page.pageNumber}</h3><p>${page.text}</p>`;
      document.getElementById('results').appendChild(div);
    });
  }, 2000);
});