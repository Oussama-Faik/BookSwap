fetch ('http://127.0.0.1:8000/api/v1/exchange-requests?status=open')
.then(response => response.json())
.then(data => {
    let x=data.data
    const divContainer = document.querySelector("#bookContainer")
    x.forEach(element => {
console.log(element.book.image_url);
        divContainer.innerHTML+= `<article class="bg-white rounded-xl border border-gray-200 shadow-sm p-4 max-w-sm">

  <!-- Header -->
  <div class="flex items-center justify-between mb-4">
    <span class="bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full">
      ${element.status}
    </span>

    <span class="bg-blue-100 text-blue-700 text-xs font-medium px-3 py-1 rounded-full">
      ${element.exchange_type}
    </span>
  </div>

  <!-- Book Information -->
  <div class="flex gap-4">

    <img
      src="http://127.0.0.1:8000${element.book.image_url}"
      alt="Book cover"
      class="w-24 h-32 object-cover rounded-lg"
    >

    <div class="flex flex-col gap-2">
      <h2 class="text-lg font-semibold text-gray-800">
      ${element.book.title}
      </h2>

      <p class="text-sm text-gray-500">
        ${element.book.author}
      </p>

      <span class="text-sm text-gray-600">
        ${element.book.category.name}
      </span>

      <div class="flex flex-wrap gap-1">
        <span class="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
          ${element.book.tags[0]}
        </span>

        <span class="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
          ${element.book.tags[1]}
        </span>
      </div>
    </div>

  </div>

  <!-- Footer -->
  <div class="border-t border-gray-100 mt-4 pt-3">

    <div class="flex justify-between items-center mb-3">
      <span class="text-sm text-gray-500">
        ${element.owner.name}
      </span>

      <span class="text-sm font-medium text-gray-700">
        ${element.offers_count}
      </span>
    </div>

    <p class="text-xs text-gray-500 mb-3">
      ${element.book.created_at}
    </p>

    <button
      class="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-medium transition"
    >
      View Details
    </button>

  </div>

</article>
`
});
}
)


