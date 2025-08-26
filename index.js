document.getElementById("product-container")
        .addEventListener("click", function(event) {
          if(event.target.className.includes("card-btn")) {
            const cardBtn = event.target;

            const productImg = cardBtn.parentNode.parentNode.parentNode.children[0].children[0].src;

            const productTitle = cardBtn.parentNode.parentNode.children[1].innerText;

            const productPrice = cardBtn.parentNode.parentNode.children[2].children[0].innerText;
            
            const totalPrice = document.getElementById("total-price").innerText;
            
            const cartContainer = document.getElementById("cart-container");

            const newCart = document.createElement("div");

            newCart.innerHTML = `
              <div
                class="bg-[#1111110d] mt-4 px-4 py-3 flex justify-between items-center rounded-xl"
              >
                <img class="w-24" src=${productImg} alt="" />
                <div class="space-y-4">
                  <h2 class="card-title">${productTitle}</h2>
                  <p><span>${productPrice}</span> TK</p>
                </div>
              </div>
            `;

            cartContainer.appendChild(newCart);

            const newTotalPrice = Number(totalPrice) + Number(productPrice);
            document.getElementById("total-price").innerText = newTotalPrice;
            
            const discount = newTotalPrice * 0.2;
            document.getElementById("discount").innerText = discount;

            const total = newTotalPrice - discount;
            document.getElementById("total").innerText = total;
          }          
        });
