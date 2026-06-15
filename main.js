  var swiper = new Swiper(".mySwiper", {
    loop: true,
      navigation: {
        nextEl: "#next",
        prevEl: "#prev",
      },
    });

   const cartIcon = document.querySelector('.cart-icon');
   const cartTab = document.querySelector('.cart-tab');
   const closeBtn = document.querySelector('.close-btn');
   const cardList = document.querySelector('.card-list');

   cartIcon.addEventListener('click', ()=> cartTab.classList.add('cart-tab-active'));
   closeBtn.addEventListener('click',()=> cartTab.classList.remove('cart-tab-active')); 

   let productsList=[];

   const showcard =() =>{
       
    productsList.forEach(product =>{
      const orderCard = document.createElement('div');
      orderCard.classList.add('order-card');

      ordercard.innerHTML =`  
      <div class="card-image">
          <img src="assest/burger.png">
      </div>

    <h4> double beef burger</h4>
    <h4 class="price">$20</h4>
    <a href="#" class="btn">Add to cart</a>
      `;

      cardList.appendChild(orderCard);
    } )
   }

   const initApp =() =>{

    fetch('products.json').then
    (response=> response.json()).then
    (data=>{
      productsList = data;
      showcard();
      console.log(productsList);
    })
   }

   initApp();