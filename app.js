let requests = [];

const myPromise = new Promise((resolve, reject) => {

  fetch("http://127.0.0.1:8000/api/v1/exchange-requests?status=open")
    .then((response) => response.json())
    .then((data) => {
      resolve(data.data);
    })
    .catch((error) => {
      reject(error);
    });

});

myPromise
  .then((data) => {
    requests = data;

    document.getElementById("demandesDisponibles").textContent =
      requests.length;

    const permanent = requests.filter(
      (element) => element.exchange_type === "permanent"
    );

    document.getElementById("échangesDéfinitifs").textContent =
      permanent.length;

    const temporary = requests.filter(
      (element) => element.exchange_type === "temporary"
    );

    document.getElementById("échangesTemporaires").textContent =
      temporary.length;

    displayRequests(requests);
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log("Finished");
  });
//*Search
const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", (e) => {
  const searchValue = e.target.value.toLowerCase();

  const filterBooks = requests.filter((element) =>
    element.book.title.toLowerCase().includes(searchValue),
  );
  displayRequests(filterBooks);
});
//*Filter
const filter = document.getElementById("filtering");
filter.addEventListener("change", (e) => {
  const selected = e.target.value.toLowerCase();
  let result;

  if (selected === "all") {
    result = requests;
  } else {
    result = requests.filter((element) => element.exchange_type === selected);
  }

  displayRequests(result);
});
//* Refresh
document
  .getElementById("reload")
  .addEventListener("click", (e) => window.location.reload());
//* Display Books
function displayRequests(array) {
  const divContainer = document.querySelector("#bookContainer");
  divContainer.innerHTML = "";
  array.forEach((element) => {
    divContainer.innerHTML += `<article class="bg-white rounded-xl border border-gray-200 shadow-sm p-4 max-w-sm">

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
      class="view-details  w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-medium transition" id="${element.book.id}"
    >
      View Details
    </button>

  </div>

</article>
        `
  })
}
//*Modal
const bookContainer = document.getElementById("bookContainer");

bookContainer.addEventListener("click", function (e) {
    console.log(e)
  const button = e.target.closest(".view-details");

  if (button) {
    const id = button.id;

    const modal = document.getElementById("details-modal");
 
    modal.classList.remove("hidden");
    modal.classList.add("flex");

    console.log("Book ID:", id);
    const closeModal = document.getElementById("close-modal-footer");
    closeModal.addEventListener("click", () => {
      modal.classList.remove("flex");
      modal.classList.add("hidden");
    });
  }
});
