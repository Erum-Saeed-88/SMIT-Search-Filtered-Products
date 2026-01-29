const productContainer = document.querySelector(".product-container");
const selectCategories = document.getElementById("Select-categories");
const searchInput = document.getElementById("search-input") ;
const submitBtn = document.getElementById("submit-btn") ;
const brandSpan = document.querySelectorAll(".brand") ;
const sort = document.getElementById("sort") ;

const dialog = document.querySelector(".productDialog");
const dialogContent = document.querySelector(".dialogContent");
const closeDialog = document.querySelector(".closeDialog");


async function fetchData() {
  const response = await fetch("https://dummyjson.com/products");
  const data = await response.json();
  return data;
}

// Display product cards
function displayProducts(products) {
  productContainer.innerHTML = "";

  if (products.length === 0) {
    productContainer.innerHTML = `<p class="not-found">No products found.</p>`;
    return;
  }

  products.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("card");

    const cardImg = document.createElement("div");
    cardImg.classList.add("card-img");
    const img = document.createElement("img");
    img.src = product.images[0];
    cardImg.appendChild(img);

if(product.images.length >= 2){

   
  img.addEventListener("mouseover", () => {
  img.style.opacity = 0.7; 

   setTimeout(() => {
    img.src = `${product.images[1]}`;  // change image
    img.style.opacity = 1; // fade in
  }, 150); // small delay to let fade-out finish
});

  img.addEventListener("mouseout", () => {
  img.style.opacity = 0.5; 

   setTimeout(() => {
    img.src = `${product.images[0]}`;  // change image
    img.style.opacity = 1; // fade in
  }, 150); // small delay to let fade-out finish
});

  };
    
    const cardBody = document.createElement("div");
    cardBody.classList.add("card-body");

    const cardHeading = document.createElement("h2");
    cardHeading.textContent = product.title;

    const cardDetails = document.createElement("p");
    cardDetails.textContent = product.description;

    const price = document.createElement("p");
    price.classList.add("price")
    price.innerText = `$ ${product.price}`
    const detailBtn = document.createElement("button");
    detailBtn.classList.add("detailBtn") ;
    detailBtn.textContent = "Details";

    cardBody.append(cardHeading, cardDetails, price , detailBtn);
    card.append(cardImg, cardBody);

    productContainer.appendChild(card);


      // Add event to the detail button
  card.querySelector(".detailBtn").addEventListener("click", () => {
    // Fill dialog with selected product data
    dialogContent.innerHTML = `
      <h2 style = "max-width: 120px; color:lightseagreen">${product.title}</h2>
     
      <p class="des">${product.description}</p>
      <div> 
         <p class ="price ">Price:  $ ${product.price}</p>
         <p> Brand Name  : ${product.brand}</p>
         <p> Ratings : ${product.rating}</p>
      </div>
      
      
      <img src="${product.images[0]}"width="300px">
    `;

    dialog.showModal(); // Open dialog
  });
 
  closeDialog.addEventListener("click", () => dialog.close());

  });

}

let allProducts = []; // to store all products globally

async function showProduct() {
  const result = await fetchData();
  allProducts = result.products; // store for reuse
  // allProducts.forEach(product => console.log(product.brand))
  // allProducts.forEach(product => console.log(product.price))

  displayProducts(allProducts);
}

showProduct();
//  filter category
// Handle category change
selectCategories.addEventListener("change", () => {
  const selected = selectCategories.value.toLowerCase();

  if (selected === "categories") {
    // show all products
    displayProducts(allProducts);
  } else {
    // filter by category
    const filtered = allProducts.filter(
      (product) => product.category.toLowerCase() === selected
    );
    displayProducts(filtered);
  }
});

// filter on search input

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();

  const filterItem = allProducts.filter(product =>
    product.title.toLowerCase().includes(value)
  );

  displayProducts(filterItem);
});

// brand filter span
brandSpan.forEach(brand => {
  brand.addEventListener("click" , ()=> {
    const brandName = brand.textContent ;
    if(brandName === "All Brands") {
      showProduct()
    }
    const filterBrand = allProducts.filter(product => product.brand === brandName )
    displayProducts(filterBrand)
  })
})

// sorting
sort.addEventListener("change" , () => {
  if(sort.value === "lowToHigh") {
  const sortedLow = [...allProducts].sort((a, b) => a.price - b.price);
  displayProducts(sortedLow);
} else if(sort.value === "highToLow"){
   const sortedHigh = [...allProducts].sort((a, b) => b.price - a.price) ;
   displayProducts(sortedHigh)
} else{
  showProduct()
}
  }
);