
const mainImage = document.getElementById('mainImage');
const thumbnails = document.querySelectorAll('.gallery .thumbnail');

thumbnails.forEach(thumbnail => {
  thumbnail.addEventListener('click', () => {
    thumbnails.forEach(tn => tn.classList.remove('active'));
    thumbnail.classList.add('active');
    mainImage.src = thumbnail.getAttribute('data-full');
  });
});







const lightbox = document.querySelector('.lightbox');
const lightboxImage = document.querySelector('.lightbox-image');
const lightboxThumbnails = document.querySelectorAll('.lightbox-thumbnails .thumbnail');

mainImage.addEventListener('click', () => {
  if (window.innerWidth >= 768) {
    lightbox.classList.remove('hidden');
    lightboxImage.src = mainImage.src;
    lightboxThumbnails.forEach(thumb => thumb.classList.remove('active'));
    lightboxThumbnails.forEach(thumb => {
      if (thumb.getAttribute('data-full') === mainImage.src) {
        thumb.classList.add('active');
      }
    });
  }
});






const closeLightboxBtn = document.querySelector('.close-lightbox');
closeLightboxBtn.addEventListener('click', () => {
  lightbox.classList.add('hidden');
});

const nextImageBtn = document.querySelector('.next-image');
const prevImageBtn = document.querySelector('.prev-image');
const imageSources = [
  '/images/image-product-1.jpg',
  '/images/image-product-2.jpg',
  '/images/image-product-3.jpg',
  '/images/image-product-4.jpg'
];

nextImageBtn.addEventListener('click', () => {
  const carousel =document.querySelector(".carousel ");
firstImage=carousel.querySelectorAll("img")[0];
       let firstImageWidth=firstImage.clientWidth+16;

carousel.scrollLeft+=firstImageWidth;

});
prevImageBtn.addEventListener('click', () => {
  const carousel =document.querySelector(".carousel ");
  firstImage=carousel.querySelectorAll("img")[0];
         let firstImageWidth=firstImage.clientWidth+16;
  
  carousel.scrollLeft-=firstImageWidth;
});
////////////////////////////
const nextImageBtn1 = document.querySelector('.next-image1');
const prevImageBtn1 = document.querySelector('.prev-image1');
let i=0;
nextImageBtn1.addEventListener('click', () => {
  const carousel1 =document.querySelector(".carousel1");
firstImage=carousel1.querySelectorAll("img")[i];
       let firstImageWidth=firstImage.clientWidth+16;

carousel1.scrollLeft+=firstImageWidth;
i++;
if(i>3)
{
  i=3;
}

});

prevImageBtn1.addEventListener('click', () => {
  const carousel1 =document.querySelector(".carousel1");
  firstImage=carousel1.querySelectorAll("img")[i];
         let firstImageWidth=firstImage.clientWidth+16;
  
  carousel1.scrollLeft-=firstImageWidth;
  i--;
  if(i<0)
    {
      i=0;
    }

});
///////////////////////////////
thumbnails.forEach(thumbnail => {
  const carousel1 =document.querySelector(".carousel1");

  thumbnail.addEventListener('click', () => {
    thumbnails.forEach(tn => tn.classList.remove('active'));
    thumbnail.classList.add('active');
    let N = thumbnail.getAttribute('N');
      if(+N!=i)
    {
      let ImageWidth=0;
while(+N!=i)
{ 
  if(+N>i)
  {
    firstImage=carousel1.querySelectorAll("img")[0];

    ImageWidth+=firstImage.clientWidth+16;
  
    ++i;
  }else{

    firstImage=carousel1.querySelectorAll("img")[0];

     ImageWidth-=firstImage.clientWidth+16;
  
    --i;
  }

}
    carousel1.scrollLeft+=ImageWidth;

    }
  });
});

/////////////////////////////////////

////////////////////////////
const thumbnails1 = document.querySelectorAll('.lightbox-content .thumbnail');

const nextImageBtn2 = document.querySelector('.lightbox-content .next-image');
const prevImageBtn2 = document.querySelector('.lightbox-content .prev-image');
let j=0;
nextImageBtn2.addEventListener('click', () => {
  const carousel1 =document.querySelector(".lightbox-content .carousel");

firstImage=carousel1.querySelectorAll("img")[j];
       let firstImageWidth=firstImage.clientWidth+16;

carousel1.scrollLeft+=firstImageWidth;
j++;
if(j>3)
{
  j=3;
}

});

prevImageBtn2.addEventListener('click', () => {
  const carousel1 =document.querySelector(".lightbox-content .carousel");
  firstImage=carousel1.querySelectorAll("img")[j];
         let firstImageWidth=firstImage.clientWidth+16;
  
  carousel1.scrollLeft-=firstImageWidth;
  j--;
  if(j<0)
    {
      j=0;
    }

});
///////////////////////////////
thumbnails1.forEach(thumbnail => {
  const carousel1 =document.querySelector(".lightbox-content .carousel");

  thumbnail.addEventListener('click', () => {
    thumbnails1.forEach(tn => tn.classList.remove('active'));
    thumbnail.classList.add('active');
    let B = thumbnail.getAttribute('B');


      if(+B!=j)
    {
      let ImageWidth=0;
while(+B!=j)
{ 
  if(+B>j)
  {
    firstImage=carousel1.querySelectorAll("img")[0];

    ImageWidth+=firstImage.clientWidth+16;
  

    ++j;
  }else{

    firstImage=carousel1.querySelectorAll("img")[0];

     ImageWidth-=firstImage.clientWidth+16;
  

    --j;
  }

}
    carousel1.scrollLeft+=ImageWidth;

    }
  });
});


//////////////////
const decreaseBtn = document.getElementById('decrease');
const increaseBtn = document.getElementById('increase');
const quantitySpan = document.getElementById('quantity');
let quantity = 0;
decreaseBtn.addEventListener('click', () => {
  if (quantity > 0) {
    quantity--;
    quantitySpan.textContent = quantity;
  }
});
increaseBtn.addEventListener('click', () => {
  quantity++;
  quantitySpan.textContent = quantity;
});
//////////////////////////////////////////////
const cartBtn = document.querySelector('.cart-btn');
const cartPopup = document.querySelector('.cart-popup');
const emptyCartText = document.querySelector('.empty-cart');
const cartItem = document.querySelector('.cart-item');
const itemPrice = document.querySelector('.item-price');
const itemQuantity = document.querySelector('.item-quantity');
const itemTotal = document.querySelector('.item-total');
const removeItemBtn = document.querySelector('.remove-item');
const numberCart=document.querySelector(".numberCart");

cartBtn.addEventListener('click', () => {
  cartPopup.classList.toggle('hidden');
});

const addToCartBtn = document.querySelector('.add-to-cart');
addToCartBtn.addEventListener('click', () => {
  if (quantity > 0) {
    numberCart.style.display = 'block';
    numberCart.innerHTML=quantity;
    emptyCartText.style.display = 'none';
    cartItem.classList.remove('hidden');
    itemQuantity.textContent = quantity;
    itemPrice.textContent = '$125.00';
    itemTotal.textContent = (125 * quantity).toFixed(2);
  }
});

removeItemBtn.addEventListener('click', () => {
  numberCart.style.display = 'none';
  numberCart.innerHTML="";
  cartItem.classList.add('hidden');
  emptyCartText.style.display = 'block';
  quantity = 0;
  quantitySpan.textContent = quantity;
});

const menuIcon = document.querySelector('.menu-icon');
const menuOverlay = document.querySelector('.menu-overlay');
const closeMenuBtn = document.querySelector('.close-menu');

menuIcon.addEventListener('click', () => {

  menuOverlay.classList.add('show');
});
closeMenuBtn.addEventListener('click', () => {

  menuOverlay.classList.remove('show');
});


